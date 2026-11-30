<?php

namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Task;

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
}
