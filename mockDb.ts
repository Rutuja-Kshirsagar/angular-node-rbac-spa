export interface User {
  id: string;
  username: string;
  role: 'General User' | 'Admin';
  email: string;
  records: string[];
}

export const mockDatabase: User[] = [
  {
    id: 'u1',
    username: 'john_doe',
    role: 'General User',
    email: 'john@example.com',
    records: ['Invoice #1024 - Paid', 'Support Ticket #441 - Resolved', 'Profile Updated - 2 days ago']
  },
  {
    id: 'u2',
    username: 'admin_rutuja',
    role: 'Admin',
    email: 'admin@system.com',
    records: ['System Log - Clear', 'Database Backup - Success', 'Security Audit - Passed']
  }
];