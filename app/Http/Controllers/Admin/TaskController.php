<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Task;
use Inertia\Inertia;

class TaskController extends Controller
{
    public function index()
    {
        // 1. Calculate the statistics
        $stats = [
            'total' => Task::count(),
            'pending' => Task::where('status', 'pending')->count(),
            'in_progress' => Task::where('status', 'in_progress')->count(),
            'done' => Task::where('status', 'done')->count(),
            // Overdue means: due date is in the past AND it's not marked as done
            'overdue' => Task::whereDate('due_date', '<', now())->where('status', '!=', 'done')->count(),
        ];

        // 2. Get the paginated tasks
        $tasks = Task::with(['company', 'assignees', 'creator'])
            ->latest()
            ->paginate(20);

        return Inertia::render('Admin/Tasks/Index', [
            'tasks' => $tasks,
            'stats' => $stats, // Pass the stats to React
        ]);
    }
}
