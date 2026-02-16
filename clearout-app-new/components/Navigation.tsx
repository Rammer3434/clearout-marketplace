/**
 * NAVIGATION COMPONENT
 * 
 * The top navigation bar that appears on every page.
 * Shows logo, links, and user auth status.
 * 
 * AI Agents: Modify this to add new nav items or change layout.
 */

'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { supabase, getCurrentUser } from '@/lib/supabase'
import styles from './Navigation.module.css'

export default function Navigation() {
  const pathname = usePathname()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    // Check if user is logged in
    getCurrentUser().then(setUser)

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          clearout
        </Link>
        
        <div className={styles.links}>
          <Link 
            href="/browse" 
            className={pathname === '/browse' ? styles.active : ''}
          >
            Browse
          </Link>
          
          {user ? (
            <>
              <Link 
                href="/dashboard" 
                className={pathname === '/dashboard' ? styles.active : ''}
              >
                Dashboard
              </Link>
              <Link href="/create" className={styles.cta}>
                + Create Listing
              </Link>
              <button onClick={handleSignOut} className={styles.signOutBtn}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className={styles.cta}>
                Sign In
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
