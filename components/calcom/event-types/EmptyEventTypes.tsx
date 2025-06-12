import Button from '@/components/ui/Button';

export default function EmptyEventTypes({ onCreate }: { onCreate?: () => void }) {
  return (
    <div className="flex flex-col h-full w-full p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">Event Types</h1>
          <p className="text-gray-600">Create events to share for people to book on your calendar.</p>
        </div>
        <Button variant="primary" size="primary" className="!rounded-full px-6 py-2 text-base font-semibold" onClick={onCreate}>+ New</Button>
      </div>
      <div className="flex flex-col items-center justify-center flex-1">
        <div className="mb-6">
          {/* Illustration SVG */}
          {/* <svg width="120" height="120" fill="none" viewBox="0 0 120 120">
            <rect width="120" height="120" rx="24" fill="#F3F4F6" />
            <rect x="30" y="40" width="60" height="40" rx="8" fill="#E5E7EB" />
            <circle cx="60" cy="60" r="12" fill="#D1D5DB" />
            <rect x="50" y="80" width="20" height="8" rx="4" fill="#E5E7EB" />
          </svg> */}
          <EmptyIcon />
        </div>
        <h2 className="text-xl font-semibold mb-2">Create your first event type</h2>
        <p className="text-gray-500 max-w-md text-center mb-6">Event types enable you to share links that show available times on your calendar and allow people to make bookings with you.</p>
        <Button variant="primary" size="primary" className="!rounded-full px-8 py-2 text-base font-semibold" onClick={onCreate}>Create</Button>
      </div>
    </div>
  );
} 




// import * as React from "react";
export const EmptyIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width={148}
    height={124}
    viewBox="0 0 148 124"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M85.614 47.315c-8.38.05-16.89-.34-24.85-2.55s-15-6.38-21.4-11.25c-4.19-3.17-8-5.69-13.44-5.31a24.8 24.8 0 0 0-14.51 5.66c-6.92 6.06-5.87 17.26-3.11 25.14 4.16 11.87 16.82 20.11 27.57 25.48 12.43 6.21 26.08 9.82 39.77 11.89 12 1.82 27.41 3.15 37.8-4.69 9.55-7.19 12.17-23.63 9.83-34.73a13.68 13.68 0 0 0-4.91-8.32c-6.71-4.9-16.71-1.63-24.25-1.46-2.75.06-5.64.13-8.5.14"
      fill="#F4F5F6"
    />
    <path
      d="M44.754 8.505v4.3m-2.15-2.15h4.3m79.43 83.56v4.3m-2.15-2.15h4.3"
      stroke="#DBDEE1"
      strokeWidth={0.85}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.263 75.645a.98.98 0 1 0 0-1.96.98.98 0 0 0 0 1.96m83.441-62.7a.98.98 0 1 0 0-1.96.98.98 0 0 0 0 1.96"
      fill="#DBDEE1"
    />
    <path
      d="M68.544 115.815c20.269 0 36.7-1.021 36.7-2.28s-16.431-2.28-36.7-2.28-36.7 1.021-36.7 2.28 16.43 2.28 36.7 2.28"
      fill="#F4F5F6"
    />
    <path
      d="M40.273 20.185h53.3a5 5 0 0 1 5 5v63.41a5 5 0 0 1-5 5h-60.13a5 5 0 0 1-5-5v-56.46z"
      fill="#fff"
      stroke="#B7BCC2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M98.334 51.085h-54.96v43.12h54.96z" fill="#D3D6DA" />
    <path
      d="M28.443 32.135h9.69a2.15 2.15 0 0 0 2.14-2.15v-9.8zm69.621 5.18h-54.36a3.83 3.83 0 0 0-3.83 3.83v11.63a3.83 3.83 0 0 0 3.83 3.83h54.36a3.83 3.83 0 0 0 3.83-3.83v-11.63a3.83 3.83 0 0 0-3.83-3.83"
      fill="#fff"
      stroke="#B7BCC2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M50.434 50.325a3.34 3.34 0 1 0 0-6.68 3.34 3.34 0 0 0 0 6.68m10.5 0a3.34 3.34 0 1 0 0-6.68 3.34 3.34 0 0 0 0 6.68m10.49 0a3.34 3.34 0 1 0 0-6.68 3.34 3.34 0 0 0 0 6.68"
      fill="#D3D6DA"
    />
    <path
      d="M98.064 58.695h-54.36a3.83 3.83 0 0 0-3.83 3.83v11.63a3.83 3.83 0 0 0 3.83 3.83h54.36a3.83 3.83 0 0 0 3.83-3.83v-11.63a3.83 3.83 0 0 0-3.83-3.83"
      fill="#fff"
      stroke="#B7BCC2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M50.434 71.715a3.34 3.34 0 1 0 0-6.68 3.34 3.34 0 0 0 0 6.68m10.5 0a3.34 3.34 0 1 0 0-6.68 3.34 3.34 0 0 0 0 6.68m10.49 0a3.34 3.34 0 1 0 0-6.68 3.34 3.34 0 0 0 0 6.68"
      fill="#D3D6DA"
    />
    <path
      d="M98.064 80.085h-54.36a3.83 3.83 0 0 0-3.83 3.83v11.63a3.83 3.83 0 0 0 3.83 3.83h54.36a3.83 3.83 0 0 0 3.83-3.83v-11.63a3.83 3.83 0 0 0-3.83-3.83"
      fill="#fff"
      stroke="#B7BCC2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M50.434 93.095a3.34 3.34 0 1 0 0-6.68 3.34 3.34 0 0 0 0 6.68m10.5 0a3.34 3.34 0 1 0 0-6.68 3.34 3.34 0 0 0 0 6.68m10.49 0a3.34 3.34 0 1 0 0-6.68 3.34 3.34 0 0 0 0 6.68"
      fill="#D3D6DA"
    />
    <path
      d="M102.984 61.675c11.449 0 20.73-9.281 20.73-20.73s-9.281-20.73-20.73-20.73-20.73 9.281-20.73 20.73 9.281 20.73 20.73 20.73"
      fill="#fff"
      stroke="#B7BCC2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="m117.703 55.985 5.52 5.52"
      stroke="#B7BCC2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="m122.607 58.825-1.714 1.793a2.02 2.02 0 0 0 .064 2.856l14.891 14.235a2.02 2.02 0 0 0 2.856-.065l1.714-1.792a2.02 2.02 0 0 0-.065-2.856l-14.89-14.235a2.02 2.02 0 0 0-2.856.064"
      fill="#fff"
      stroke="#B7BCC2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

