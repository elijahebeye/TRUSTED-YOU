
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Home() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const session = supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user || null);
    });
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <div className="p-8 text-center">
      <h1 className="text-3xl font-bold mb-4">iTRuST</h1>
      {!user ? (
        <a href="/login" className="text-blue-500 underline">Sign in</a>
      ) : (
        <div>
          <p className="mb-4">Welcome, {user.email}</p>
          <button onClick={handleSignOut} className="bg-red-500 text-white px-4 py-2 rounded">Sign Out</button>
        </div>
      )}
    </div>
  );
}
