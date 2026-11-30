import { Head, Link } from '@inertiajs/react';

export default function Index({ tasks, stats }) {
    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <Head title="All Platform Tasks" />

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <h1>Platform Task Overview</h1>
                <Link href="/admin/dashboard" style={{ padding: '10px 15px', backgroundColor: '#6c757d', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
                    ← Back to Admin Dashboard
                </Link>
            </div>

            {/* Statistics Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                <div style={{ padding: '20px', backgroundColor: '#e3f2fd', borderRadius: '8px', borderLeft: '5px solid #2196f3' }}>
                    <div style={{ fontSize: '0.9em', color: '#555' }}>Total Tasks</div>
                    <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#1565c0' }}>{stats.total}</div>
                </div>

                <div style={{ padding: '20px', backgroundColor: '#fff3e0', borderRadius: '8px', borderLeft: '5px solid #ff9800' }}>
                    <div style={{ fontSize: '0.9em', color: '#555' }}>Pending</div>
                    <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#e65100' }}>{stats.pending}</div>
                </div>

                <div style={{ padding: '20px', backgroundColor: '#e8f5e9', borderRadius: '8px', borderLeft: '5px solid #4caf50' }}>
                    <div style={{ fontSize: '0.9em', color: '#555' }}>In Progress</div>
                    <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#2e7d32' }}>{stats.in_progress}</div>
                </div>

                <div style={{ padding: '20px', backgroundColor: '#f3e5f5', borderRadius: '8px', borderLeft: '5px solid #9c27b0' }}>
                    <div style={{ fontSize: '0.9em', color: '#555' }}>Completed</div>
                    <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#6a1b9a' }}>{stats.done}</div>
                </div>

                <div style={{ padding: '20px', backgroundColor: '#ffebee', borderRadius: '8px', borderLeft: '5px solid #f44336' }}>
                    <div style={{ fontSize: '0.9em', color: '#555' }}>Overdue</div>
                    <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#c62828' }}>{stats.overdue}</div>
                </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f8f9fa', textAlign: 'left' }}>
                            <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Company</th>
                            <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Task Title</th>
                            <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Status</th>
                            <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Assignees</th>
                            <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Created By</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.data.map((task) => (
                            <tr key={task.id} style={{ borderBottom: '1px solid #ddd' }}>
                                <td style={{ padding: '12px', fontWeight: 'bold' }}>{task.company?.name || 'Unknown'}</td>
                                <td style={{ padding: '12px' }}>{task.title}</td>
                                <td style={{ padding: '12px' }}>
                                    <span style={{
                                        padding: '4px 8px',
                                        borderRadius: '12px',
                                        fontSize: '0.85em',
                                        backgroundColor: task.status === 'done' ? '#d4edda' : task.status === 'in_progress' ? '#fff3cd' : '#f8d7da',
                                        color: task.status === 'done' ? '#155724' : task.status === 'in_progress' ? '#856404' : '#721c24'
                                    }}>
                                        {task.status}
                                    </span>
                                </td>
                                <td style={{ padding: '12px', fontSize: '0.9em', color: '#555' }}>
                                    {task.assignees.map(u => u.first_name).join(', ') || 'Unassigned'}
                                </td>
                                <td style={{ padding: '12px', fontSize: '0.9em', color: '#555' }}>
                                    {task.creator ? `${task.creator.first_name} ${task.creator.last_name}` : 'Unknown'}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {tasks.links && (
                <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'center', gap: '10px' }}>
                    {tasks.links.map((link, index) => (
                        <Link
                            key={index}
                            href={link.url || '#'}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            style={{
                                padding: '8px 12px',
                                border: '1px solid #ccc',
                                borderRadius: '4px',
                                textDecoration: 'none',
                                color: link.active ? '#fff' : '#000',
                                backgroundColor: link.active ? '#007bff' : '#fff',
                                opacity: link.url ? 1 : 0.5
                            }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
