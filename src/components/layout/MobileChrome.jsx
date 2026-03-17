import { ReactNode } from "react";

/**
 * Mobile-only visual shell.
 * Desktop/tablet remains unchanged via responsive classes.
 */
export function MobileChrome({ children }) {
  return (
    <>
      {/* Background (mobile only) */}
      <div className="md:hidden fixed inset-0 bg-gradient-to-br from-blue-50 to-purple-50" />
      
      {/* Mobile container + card surface (mobile only) */}
      <div className="md:hidden fixed inset-0 flex flex-col">
        <div className="flex-1 flex flex-col overflow-y-auto">
          <div className="flex-1 p-4">
            <div className="bg-white rounded-xl shadow-lg min-h-full">
              {children}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
