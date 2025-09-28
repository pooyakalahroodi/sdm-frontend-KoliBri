// src/features/users/components/UserForm.tsx
import React, { useState } from 'react';
import { useCreateUser } from '../hooks';
import type { CreateUser } from '../../../models/user';

export default function UserForm() {
  const [form, setForm] = useState<CreateUser>({
    username: '',
    name: '',
    surname: '',
    email: '',
    department: '',
    enabled: true
  });

  const createUser = useCreateUser();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: name === 'enabled' ? value === 'true' : value
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    try {
      await createUser.mutateAsync(form);
      setForm({
        username: '',
        name: '',
        surname: '',
        email: '',
        department: '',
        enabled: true
      });
    } catch (err: any) {
      setError(err?.message || 'Failed to create user');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form-grid">
      {error && <div className="alert" style={{ gridColumn: '1 / span 2' }}>{error}</div>}

      <label>
        Username
        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Username"
          required
        />
      </label>

      <label>
        Name
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          required
        />
      </label>

      <label>
        Surname
        <input
          name="surname"
          value={form.surname}
          onChange={handleChange}
          placeholder="Surname"
          required
        />
      </label>

      <label>
        Email
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />
      </label>

      <label>
        Department
        <input
          name="department"
          value={form.department}
          onChange={handleChange}
          placeholder="Department"
          required
        />
      </label>

      <label>
        Enabled
        <select
          name="enabled"
          value={form.enabled.toString()}
          onChange={handleChange}
          required
        >
          <option value="true">Yes</option>
          <option value="false">No</option>
        </select>
      </label>

      <button
        type="submit"
        className="btn"
        style={{ gridColumn: '1 / span 2' }}
      >
        {saving ? 'Creating...' : 'Create User'}
      </button>
    </form>
  );
}
