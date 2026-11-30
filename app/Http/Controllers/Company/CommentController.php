<?php

namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Task;
use App\Models\Comment;

class CommentController extends Controller
{
    public function store(Request $request, Task $task)
    {
        if ($task->company_id !== auth()->user()->company_id) {
            abort(403, 'Unauthorized action.');
        }

        $validated = $request->validate([
            'body' => 'nullable|string|max:1000', // Made nullable so users can just send a file
            'file' => 'nullable|file|mimes:jpg,png,pdf,doc,docx|max:2048', // Max 2MB
        ]);

        // If both body and file are empty, reject it
        if (empty($validated['body']) && !$request->hasFile('file')) {
            return back()->withErrors(['body' => 'Please provide a comment or a file.']);
        }

        $filePath = null;
        if ($request->hasFile('file')) {
            // Save the file to storage/app/public/task_files
            $filePath = $request->file('file')->store('task_files', 'public');
        }

        $task->comments()->create([
            'user_id' => auth()->id(),
            'body' => $validated['body'] ?? null,
            'file_path' => $filePath,
        ]);

        return redirect()->back()->with('success', 'Comment added!');
    }

        public function destroy(Task $task, Comment $comment)
    {
        // Security: Ensure the comment belongs to the task, and the task belongs to the user's company
        if ($comment->task_id !== $task->id || $task->company_id !== auth()->user()->company_id) {
            abort(403, 'Unauthorized action.');
        }

        // Optional: Only let the author delete their own comment
        if ($comment->user_id !== auth()->id()) {
            abort(403, 'You can only delete your own comments.');
        }

        $comment->delete();

        return redirect()->back()->with('success', 'Comment deleted.');
    }
}
