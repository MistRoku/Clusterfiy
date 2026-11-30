import { Head, Link, usePage } from '@inertiajs/react';
import Navbar from '../../../Components/Navbar';

export default function Index({ tasks, user }) {
    const { flash } = usePage().props;

    return (
        <div>
            <Navbar user={user} />
            <div style={{ padding: '20px', fontFamily: 'sans-serif' }}></div>
            <Head title="My Tasks" />

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <h1>Company Tasks</h1>
                <Link href="/company/tasks/create" style={{ padding: '10px 15px', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
                    + New Task
                </Link>
            </div>

            {flash?.success && <div style={{ color: 'green', marginBottom: '15px' }}>{flash.success}</div>}

            {/* Notice we use tasks.data here, not just tasks */}
            {tasks.data.length === 0 ? (
                <p>No tasks yet. Create one to get started!</p>
            ) : (
                <div style={{ display: 'grid', gap: '15px' }}>
                    {tasks.data.map((task) => (
                        <div key={task.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
                            <Link href={`/company/tasks/${task.id}`} style={{ textDecoration: 'none', color: '#007bff' }}>
                                <h3 style={{ margin: '0 0 10px 0' }}>{task.title}</h3>
                            </Link>
                            <p style={{ margin: '0 0 10px 0', color: '#666' }}>{task.description}</p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9em', color: '#555' }}>
                                <span>Status: <strong>{task.status}</strong></span>
                                <span>Due: {task.due_date || 'No date'}</span>
                                <span>Assigned to: {task.assignees.map(u => u.first_name).join(', ')}</span>
                                <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'flex-end' }}>
                                    <Link href={`/company/tasks/${task.id}/edit`} style={{ padding: '6px 12px', backgroundColor: '#ffc107', color: '#000', textDecoration: 'none', borderRadius: '4px', fontSize: '0.9em' }}>
                                        Edit
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Pagination Links */}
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
