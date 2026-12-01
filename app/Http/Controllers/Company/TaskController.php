<?php

namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Task;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Illuminate\Notifications\DatabaseNotification;

class TaskController extends Controller
{
    // Show all tasks for the logged-in user's company
    public function index()
    {
        $user = Auth::user();

        // Get all tasks for this company, with their assignees loaded
        $tasks = Task::where('company_id', $user->company_id)
            ->with('assignees')
            ->latest()
            ->paginate(10); //Only loads 10 tasks per page

        return Inertia::render('Company/Tasks/Index', [
            'tasks' => $tasks,
            'user' => auth()->user(), // Add this line
        ]);
    }

    // Show the form to create a new task
    public function create()
    {
        $user = Auth::user();

        // Get all users in this company so we can assign tasks to them
        $users = User::where('company_id', $user->company_id)->get();

        return Inertia::render('Company/Tasks/Create', [
            'users' => $users,
        ]);
    }

    // Save the new task
    public function store(Request $request)
    {
        $user = Auth::user();

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:pending,in_progress,done',
            'due_date' => 'nullable|date',
            'assignees' => 'required|array|min:1', // Must assign at least one user
            'assignees.*' => 'exists:users,id',
        ]);

        // 1. Create the task
        $task = Task::create([
            'company_id' => $user->company_id,
            'created_by' => $user->id,
            'title' => $validated['title'],
            'description' => $validated['description'] ?? null,
            'status' => $validated['status'],
            'due_date' => $validated['due_date'] ?? null,
        ]);

        // 2. Attach the assigned users to the task (this populates the task_user table)
        $task->assignees()->attach($validated['assignees']);

        // Notify each assigned user
        $assignedUsers = User::whereIn('id', $validated['assignees'])->get();
        foreach ($assignedUsers as $user) {
            $user->notify(new \App\Notifications\TaskAssigned($task));
        }

        return redirect()->route('company.tasks.index')->with('success', 'Task created successfully!');
    }

    public function update(Request $request, Task $task)
    {
        if ($task->company_id !== auth()->user()->company_id) {
            abort(403, 'Unauthorized action.');
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:pending,in_progress,done',
            'due_date' => 'nullable|date',
            'assignees' => 'required|array|min:1',
            'assignees.*' => 'exists:users,id',
        ]);

        // 1. Update the main task details
        $task->update($validated);

        // 2. Sync the assignees.
        // sync() removes anyone not in the array and adds anyone who is.
        $task->assignees()->sync($validated['assignees']);

        return redirect()->route('company.tasks.index')->with('success', 'Task updated successfully!');
    }

    public function show(Task $task)
    {
        // Security check: Ensure the task belongs to the user's company
        if ($task->company_id !== auth()->user()->company_id) {
            abort(403, 'Unauthorized action.');
        }

        // Load the task with its comments and the users who wrote them
        $task->load(['comments.user', 'creator']);

        return Inertia::render('Company/Tasks/Show', [
            'task' => $task,
            'currentUser' => auth()->user(), // Add this
        ]);
    }

    public function edit(Task $task)
    {
        if ($task->company_id !== auth()->user()->company_id) {
            abort(403, 'Unauthorized action.');
        }

        // THIS IS THE FIX: Force Laravel to fetch the assignees
        $task->load('assignees');

        $users = User::where('company_id', auth()->user()->company_id)->get();

        return Inertia::render('Company/Tasks/Edit', [
            'task' => $task,
            'users' => $users,
        ]);
    }

        public function destroy(Task $task)
    {
        if ($task->company_id !== auth()->user()->company_id) {
            abort(403, 'Unauthorized action.');
        }

        // Clean up any notifications that point to this task.
        // The 'data->task_id' arrow syntax lets Laravel read inside the JSON blob.
        DatabaseNotification::where('data->task_id', $task->id)->delete();

        $task->delete();

        return redirect()->route('company.tasks.index')->with('success', 'Task deleted successfully!');
    }
}
