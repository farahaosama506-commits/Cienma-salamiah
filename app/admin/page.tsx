'use client';

import { useState, useEffect } from 'react';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // مؤقتاً - سيتم إضافة نظام المصادقة لاحقاً
    setIsAuthenticated(true);
  }, []);

  if (!isAuthenticated) {
    return (
      <div className="admin-login">
        <h1>تسجيل الدخول</h1>
        <form>
          <input type="text" placeholder="Username" />
          <input type="password" placeholder="Password" />
          <button type="submit">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <h1>لوحة التحكم</h1>
      <p>مرحباً بك في لوحة تحكم الموقع</p>
    </div>
  );
}