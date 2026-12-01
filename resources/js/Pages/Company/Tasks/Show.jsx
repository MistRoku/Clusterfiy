import { Head, useForm, Link, usePage, router } from '@inertiajs/react';

export default function Show({ task, currentUser }) {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors, reset } = useForm({
        body: '',
        file: null
    });

    function submit(e) {
        e.preventDefault();
        post(`/company/tasks/${task.id}/comments`, {
            onSuccess: () => reset(),
        });
    }

    // Format the date nicely
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-ZA', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
            <Head title={task.title} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <Link href="/company/tasks" style={{ textDecoration: 'none', color: 'blue' }}>
                    ← Back to Tasks
                </Link>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                    <Link href="/company/tasks" style={{ textDecoration: 'none', color: 'blue' }}>
                        ← Back to Tasks
                    </Link>
                    <button
                        onClick={() => {
                            if (confirm('Are you sure you want to delete this task? This cannot be undone.')) {
                                router.delete(`/company/tasks/${task.id}`);
                            }
                        }}
                        style={{
                            padding: '8px 16px',
                            backgroundColor: '#dc3545',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            marginLeft: '20px',
                            fontWeight: 'bold'
                        }}
                    >
                        Delete Task
                    </button>
                </div>
                <Link href={`/company/tasks/${task.id}/edit`} style={{ padding: '8px 16px', backgroundColor: '#ffc107', color: '#000', textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold' }}>
                    ✏️ Edit Task
                </Link>
            </div>

            {/* Task Details */}
            <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
                <h1 style={{ marginTop: 0 }}>{task.title}</h1>
                <p style={{ color: '#666' }}>{task.description || 'No description provided.'}</p>

                <div style={{ display: 'flex', gap: '20px', fontSize: '0.9em', color: '#555', marginTop: '20px' }}>
                    <span>Status: <strong>{task.status}</strong></span>
                    <span>Due: {task.due_date ? new Date(task.due_date).toLocaleDateString() : 'No date'}</span>
                    <span>Created by: {task.creator ? `${task.creator.first_name} ${task.creator.last_name}` : 'Unknown'}</span>
                </div>
            </div>

            {/* Comments Section */}
            <h2>Comments</h2>

            {flash?.success && <div style={{ color: 'green', marginBottom: '15px' }}>{flash.success}</div>}

            {task.comments.length === 0 ? (
                <p style={{ color: '#888' }}>No comments yet. Start the conversation below!</p>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px' }}>
                    {task.comments.map((comment) => (
                        <div key={comment.id} style={{ border: '1px solid #eee', padding: '15px', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.85em', color: '#777' }}>
                                <strong>{comment.user.first_name} {comment.user.last_name}</strong>
                                <span>{formatDate(comment.created_at)}</span>
                            </div>
                            <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{comment.body}</p>
                            {comment.file_path && (
                                <div style={{ marginTop: '10px' }}>
                                    {/* Check if it's an image */}
                                    {['jpg', 'jpeg', 'png', 'gif'].some(ext => comment.file_path.endsWith(ext)) ? (
                                        <img
                                            src={`/storage/${comment.file_path}`}
                                            alt="Attachment"
                                            style={{ maxWidth: '100%', borderRadius: '5px', border: '1px solid #ddd' }}
                                        />
                                    ) : (
                                        <a
                                            href={`/storage/${comment.file_path}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ color: '#007bff', textDecoration: 'underline' }}
                                        >
                                            Download Attachment
                                        </a>
                                    )}
                                </div>
                            )}

                            {comment.user_id === currentUser.id && (
                                <button
                                    onClick={() => {
                                        if (confirm('Are you sure you want to delete this comment?')) {
                                            router.delete(`/company/tasks/${task.id}/comments/${comment.id}`);
                                        }
                                    }}
                                    style={{ marginTop: '10px', padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8em' }}
                                >
                                    Delete
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Add Comment Form */}
            <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
                <h3 style={{ marginTop: 0 }}>Add a Comment</h3>
                <form onSubmit={submit}>
                    <textarea
                        value={data.body}
                        onChange={(e) => setData('body', e.target.value)}
                        placeholder="Write your comment here..."
                        required
                        style={{ width: '100%', padding: '10px', height: '100px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
                    />
                    <div style={{ marginBottom: '10px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Attach a file (Optional):</label>
                        <input
                            type="file"
                            onChange={(e) => setData('file', e.target.files[0])}
                            style={{ padding: '5px' }}
                        />
                        {errors.file && <div style={{ color: 'red' }}>{errors.file}</div>}
                    </div>
                    {errors.body && <div style={{ color: 'red', marginBottom: '10px' }}>{errors.body}</div>}
                    <button
                        type="submit"
                        disabled={processing}
                        style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                    >
                        {processing ? 'Posting...' : 'Post Comment'}
                    </button>
                </form>
            </div>
        </div>
    );
}
