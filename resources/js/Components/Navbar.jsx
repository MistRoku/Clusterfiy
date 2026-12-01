import { Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function Navbar() {
    const { post, processing } = useForm({});
    // Extract global data shared by Inertia
    const { auth, unreadNotifications } = usePage().props;
    const [showDropdown, setShowDropdown] = useState(false);

    // Safely get the user and their notifications
    const user = auth?.user;
    const notifications = user?.unread_notifications || [];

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

            {/* MIDDLE: Notification Bell */}
            <div style={{ position: 'relative' }}>
                <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'white',
                        fontSize: '1.5em',
                        cursor: 'pointer',
                        position: 'relative',
                        padding: '0 15px'
                    }}
                >
                    🔔
                    {unreadNotifications > 0 && (
                        <span style={{
                            position: 'absolute',
                            top: '-2px',
                            right: '5px',
                            backgroundColor: '#e74c3c',
                            color: 'white',
                            borderRadius: '50%',
                            padding: '2px 6px',
                            fontSize: '0.4em',
                            fontWeight: 'bold'
                        }}>
                            {unreadNotifications}
                        </span>
                    )}
                </button>

                {showDropdown && (
                    <div style={{
                        position: 'absolute',
                        right: 0,
                        top: '50px',
                        backgroundColor: 'white',
                        color: 'black',
                        border: '1px solid #ccc',
                        borderRadius: '5px',
                        width: '320px',
                        zIndex: 1000,
                        boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                    }}>
                        <div style={{ padding: '12px', borderBottom: '1px solid #eee', fontWeight: 'bold', backgroundColor: '#f8f9fa' }}>
                            Notifications
                        </div>
                        {notifications.length === 0 ? (
                            <div style={{ padding: '20px', color: '#888', textAlign: 'center' }}>No new notifications.</div>
                        ) : (
                            notifications.map((notif) => (
                                <Link
                                    key={notif.id}
                                    href={`/company/tasks/${notif.data.task_id}`}
                                    onClick={() => setShowDropdown(false)}
                                    style={{ display: 'block', padding: '12px', borderBottom: '1px solid #eee', textDecoration: 'none', color: '#333' }}
                                >
                                    {notif.data.message}
                                </Link>
                            ))
                        )}
                    </div>
                )}
            </div>

            {/* Right Side: User Info & Logout */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <span style={{ fontSize: '0.9em' }}>Logged in as: <strong>{user?.first_name} {user?.last_name}</strong></span>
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
