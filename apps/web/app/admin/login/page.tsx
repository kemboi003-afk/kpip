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
        src="/images/community-meeting.jpg"
      />
      <div className="admin-login-scrim" aria-hidden="true" />

      <Link className="admin-login-brand" href="/" aria-label="CivicWatch home">
        <span className="admin-login-mark" aria-hidden="true">
          C
        </span>
        <span>
          <strong>CivicWatch</strong>
          <small>ADMINISTRATION</small>
        </span>
      </Link>

      <section className="admin-login-card" aria-labelledby="admin-login-heading">
        <span className="admin-login-eyebrow">ANALYST WORKSPACE</span>
        <h1 id="admin-login-heading">Welcome back.</h1>
        <p className="admin-login-intro">
          Admin access is available through a protected Vercel preview for now.
        </p>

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
            Staff sign-in coming later
          </button>
        </div>

        <p className="admin-login-status" id="admin-login-status" role="status">
          This form does not send or store credentials. Use your Vercel account to open the
          protected preview; staff-number sign-in can be added when the identity system is ready.
        </p>

        <Link className="admin-login-back" href="/">
          <span aria-hidden="true">←</span> Back to CivicWatch
        </Link>
      </section>

      <p className="admin-login-footer">PEOPLE · DIGNITY · POSSIBILITY</p>
    </main>
  );
}
