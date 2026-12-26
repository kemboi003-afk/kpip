import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Admin sign in | CivicWatch',
  description: 'Sign in to the CivicWatch administration workspace.',
};

export default function AdminLoginPage() {
  return (
    <main className="admin-login-screen">
      <Image
        alt=""
        className="admin-login-photo"
        fill
        priority
        sizes="100vw"
        src="/images/women-leadership.jpg"
      />
      <div className="admin-login-scrim" aria-hidden="true" />

      <section className="admin-login-card" aria-labelledby="admin-login-heading">
        <Link className="admin-login-brand" href="/" aria-label="CivicWatch home">
          <span className="admin-login-mark" aria-hidden="true">
            <Image alt="" height={1024} src="/images/civicwatch-logo.png" width={1536} />
          </span>
          <strong>CivicWatch</strong>
        </Link>
        <h1 id="admin-login-heading">Staff Login</h1>
        <p className="admin-login-intro">Sign in to your CivicWatch analyst workspace.</p>

        <div className="admin-login-fields" aria-describedby="admin-login-status">
          <label>
            Staff number
            <input
              autoComplete="username"
              disabled
              name="staffNumber"
              placeholder="Enter your staff number"
              type="text"
            />
          </label>
          <label>
            Password
            <input
              autoComplete="current-password"
              disabled
              name="password"
              placeholder="Enter your password"
              type="password"
            />
          </label>
          <button className="admin-login-submit" disabled type="button">
            Sign In
          </button>
        </div>

        <p className="admin-login-status" id="admin-login-status" role="status">
          Temporary access uses your Vercel account on the protected preview.
        </p>

        <Link className="admin-login-back" href="/">
          Back to CivicWatch
        </Link>
      </section>
    </main>
  );
}
