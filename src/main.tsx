import { Component, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

class RootErrorBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div
          dir="rtl"
          className="min-h-screen bg-[#F5F3EF] text-[#0B1B3B] flex flex-col items-center justify-center px-6 text-center"
        >
          <h1 className="font-serif text-2xl font-bold mb-3">
            جاري إعادة تحميل الصفحة
          </h1>
          <p className="text-sm text-[#5C5954] max-w-md mb-6">
            حدث تعثّر مؤقت أثناء تحميل أحد الملفات. اضغطي الزر بالأسفل لإعادة
            التحميل.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 rounded-full bg-[#0B1B3B] text-[#F5F3EF] text-xs font-medium cursor-pointer"
          >
            إعادة التحميل
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <RootErrorBoundary>
    <App />
  </RootErrorBoundary>
);
