import { Link, useForm } from '@inertiajs/react';

export default function Navbar({ user }) {
    const { post, processing } = useForm({});

    function logout(e) {
        e.preventDefault();
        post('/company/logout');
    }

    return (
        <nav style={{
            backgroundColor: '#2c3e50',
            color: 'white',
            padding: '15px 30px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '30px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
            {/* Left Side: Links */}
            <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
                <Link href="/company/dashboard" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1em' }}>
                    🏠 Dashboard
                </Link>
                <Link href="/company/tasks" style={{ color: '#bdc3c7', textDecoration: 'none' }}>
                    📋 Tasks
                </Link>
            </div>

            {/* Right Side: User Info & Logout */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <span style={{ fontSize: '0.9em' }}>Logged in as: <strong>{user.first_name} {user.last_name}</strong></span>
                <form onSubmit={logout}>
                    <button
                        type="submit"
                        disabled={processing}
                        style={{
                            backgroundColor: '#e74c3c',
                            color: 'white',
                            border: 'none',
                            padding: '8px 16px',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}
                    >
                        {processing ? 'Logging out...' : 'Logout'}
                    </button>
                </form>
            </div>
        </nav>
    );
}
