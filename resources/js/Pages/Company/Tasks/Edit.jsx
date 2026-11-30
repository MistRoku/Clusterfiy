import { Head, useForm, Link } from '@inertiajs/react';

export default function Edit({ task, users }) {
    const { data, setData, put, processing, errors } = useForm({
        title: task.title,
        description: task.description || '',
        status: task.status,
        // Format the date to YYYY-MM-DD for the HTML date input
        due_date: task.due_date ? task.due_date.substring(0, 10) : '',
        assignees: task.assignees.map(u => u.id),
    });

    function submit(e) {
        e.preventDefault();
        put(`/company/tasks/${task.id}`);
    }

    function toggleUser(userId) {
        if (data.assignees.includes(userId)) {
            setData('assignees', data.assignees.filter(id => id !== userId));
        } else {
            setData('assignees', [...data.assignees, userId]);
        }
    }

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '600px' }}>
            <Head title="Edit Task" />
            <Link href="/company/tasks" style={{ textDecoration: 'none', color: 'blue' }}>← Back to Tasks</Link>
            <h1>Edit Task</h1>

            <form onSubmit={submit}>
                <div style={{ marginBottom: '15px' }}>
                    <label>Title *</label><br />
                    <input type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} required style={{ width: '100%', padding: '8px' }} />
                    {errors.title && <span style={{ color: 'red' }}>{errors.title}</span>}
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label>Description</label><br />
                    <textarea value={data.description} onChange={(e) => setData('description', e.target.value)} style={{ width: '100%', padding: '8px', height: '100px' }} />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label>Status *</label><br />
                    <select value={data.status} onChange={(e) => setData('status', e.target.value)} style={{ width: '100%', padding: '8px' }}>
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="done">Done</option>
                    </select>
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label>Due Date</label><br />
                    <input type="date" value={data.due_date} onChange={(e) => setData('due_date', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label>Assign To *</label><br />
                    <div style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '5px' }}>
                        {users.map((user) => (
                            <div key={user.id} style={{ marginBottom: '5px' }}>
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={data.assignees.includes(user.id)}
                                        onChange={() => toggleUser(user.id)}
                                    />
                                    {' '}{user.first_name} {user.last_name} ({user.role})
                                </label>
                            </div>
                        ))}
                    </div>
                    {errors.assignees && <span style={{ color: 'red' }}>{errors.assignees}</span>}
                </div>

                <button type="submit" disabled={processing} style={{ padding: '10px 20px', backgroundColor: '#ffc107', color: '#000', border: 'none', borderRadius: '5px', fontWeight: 'bold' }}>
                    {processing ? 'Updating...' : 'Update Task'}
                </button>
            </form>
        </div>
    );
}
