import { Head, useForm, usePage, Link } from '@inertiajs/react';

export default function Dashboard({ companies, stats, tasks }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        industry: '',
        package_tier: 'basic',
    });

    const { flash } = usePage().props;

    function submit(e) {
        e.preventDefault();
        post(route('admin.companies.store'), {
            onSuccess: () => reset(),
        });
    }

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
            <Head title="Master Admin Dashboard" />
            <h1>Master Admin Dashboard</h1>

            {flash && flash.success && (
                <div style={{ color: 'green', marginBottom: '20px', padding: '10px', backgroundColor: '#e6fffa', border: '1px solid #b2f5ea', borderRadius: '5px' }}>
                    {flash.success}
                </div>
            )}

            {/* --- NEW: Platform Stats --- */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '40px' }}>
                <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                    <h3 style={{ margin: 0, color: '#666' }}>Total Companies</h3>
                    <p style={{ fontSize: '2em', fontWeight: 'bold', margin: '10px 0 0 0' }}>{stats.total_companies}</p>
                </div>
                <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                    <h3 style={{ margin: 0, color: '#666' }}>Total Users</h3>
                    <p style={{ fontSize: '2em', fontWeight: 'bold', margin: '10px 0 0 0' }}>{stats.total_users}</p>
                </div>
                <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                    <h3 style={{ margin: 0, color: '#666' }}>Total Tasks</h3>
                    <p style={{ fontSize: '2em', fontWeight: 'bold', margin: '10px 0 0 0' }}>{stats.total_tasks}</p>
                </div>
            </div>

            {/* --- NEW: Recent Tasks Across All Companies --- */}
            <h2>Recent Platform Tasks</h2>
            {tasks.length === 0 ? (
                <p>No tasks have been created yet.</p>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '40px' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f8f9fa', textAlign: 'left' }}>
                            <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Task</th>
                            <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Company</th>
                            <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Assigned To</th>
                            <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.map((task) => (
                            <tr key={task.id}>
                                <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{task.title}</td>
                                <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{task.company.name}</td>
                                <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                                    {task.assignees.map(u => u.first_name).join(', ')}
                                </td>
                                <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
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
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            {/* --- Existing: Create Company Form --- */}
            <div style={{ border: '1px solid #ccc', padding: '20px', marginBottom: '40px', borderRadius: '8px' }}>
                <h2>Create New Company</h2>
                <form onSubmit={submit}>
                    <div style={{ marginBottom: '10px' }}>
                        <label>Company Name *</label><br />
                        <input type="text" value={data.name} onChange={(e) => setData('name', e.target.value)} required />
                        {errors.name && <span style={{ color: 'red' }}>{errors.name}</span>}
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <label>Industry</label><br />
                        <input type="text" value={data.industry} onChange={(e) => setData('industry', e.target.value)} />
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <label>Package Tier *</label><br />
                        <select value={data.package_tier} onChange={(e) => setData('package_tier', e.target.value)}>
                            <option value="basic">Basic</option>
                            <option value="pro">Pro</option>
                            <option value="enterprise">Enterprise</option>
                        </select>
                    </div>
                    <button type="submit" disabled={processing} style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                        {processing ? 'Creating...' : 'Create Company'}
                    </button>
                </form>
            </div>

            {/* --- Existing: Company List --- */}
            <h2>Existing Companies</h2>
            {companies.length === 0 ? (
                <p>No companies yet.</p>
            ) : (
                <ul>
                    {companies.map((company) => (
                        <li key={company.id} style={{ marginBottom: '10px', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>
                            <strong>{company.name}</strong> ({company.package_tier}) - {company.status}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
