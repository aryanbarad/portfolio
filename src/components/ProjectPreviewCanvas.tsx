import {
  CreditCard,
  MessageSquare,
  Play,
  ShieldCheck,
  ShoppingBag,
  Users,
  Video,
} from 'lucide-react';
import { type ProjectItem } from '../data/portfolioData';

interface ProjectPreviewCanvasProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectPreviewCanvas({
  project,
  className = '',
}: ProjectPreviewCanvasProps) {
  if (project.id === 'video-streaming') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#0F1016] via-[#1B1D2B] to-[#12131A] p-4 sm:p-5 text-white flex flex-col justify-between ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 w-44 h-44 rounded-full bg-[#5E5CE6]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-[#8EC5F0]/25 blur-3xl"
        />

        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#A1A1A6]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F4C6D0]/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E8E36A]/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#8EC5F0]/70" />
            <span className="ml-2 text-white/80">stream.api/v1/videos</span>
          </div>
          <span className="inline-flex items-center gap-1 text-[#8EC5F0]">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            JWT + Refresh
          </span>
        </div>

        {/* Main Video Player + Queue */}
        <div className="relative z-10 grid grid-cols-12 gap-3 my-2 flex-1 items-stretch">
          <div className="col-span-8 rounded-xl bg-gradient-to-tr from-[#232645] via-[#3A357A] to-[#5E5CE6]/70 border border-white/15 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-white/80">CLOUDINARY HLS · 1080P</span>
              <Video className="w-3.5 h-3.5 text-white/80" aria-hidden="true" />
            </div>
            <div className="flex items-center justify-center my-1">
              <span className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center">
                <Play className="w-4 h-4 fill-white text-white ml-0.5" aria-hidden="true" />
              </span>
            </div>
            <div className="space-y-1">
              <div className="h-1 w-full rounded-full bg-white/20 overflow-hidden">
                <div className="h-full w-2/3 rounded-full bg-[#8EC5F0]" />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-white/75 tabular-nums">
                <span>08:42</span>
                <span>12:30</span>
              </div>
            </div>
          </div>

          <div className="col-span-4 flex flex-col gap-2">
            {[
              { title: 'Express MVC Pipeline', len: '14:20' },
              { title: 'MongoDB Aggregation', len: '09:15' },
              { title: 'JWT Token Rotation', len: '11:04' },
            ].map((item) => (
              <div
                key={item.title}
                className="flex-1 rounded-lg bg-white/8 border border-white/10 px-2.5 py-1.5 flex flex-col justify-center"
              >
                <div className="text-[10px] font-medium text-white truncate">{item.title}</div>
                <div className="text-[9px] font-mono text-[#A1A1A6] tabular-nums">{item.len}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'ecommerce') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#F7F6FA] via-[#FFFFFF] to-[#F3EDF5] p-4 sm:p-5 text-[#1D1D1F] flex flex-col justify-between ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-8 w-44 h-44 rounded-full bg-[#F4C6D0]/55 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-[#8EC5F0]/40 blur-3xl"
        />

        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#6E6E73]">
          <span className="inline-flex items-center gap-1.5 font-sans font-semibold text-[#1D1D1F]">
            <ShoppingBag className="w-3.5 h-3.5 text-[#0071E3]" aria-hidden="true" />
            MERN Commerce
          </span>
          <span className="inline-flex items-center gap-1 text-[#0066CC]">
            <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
            Stripe · Razorpay
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-12 gap-3 my-2 flex-1 items-stretch">
          <div className="col-span-7 grid grid-cols-2 gap-2">
            {[
              { name: 'Mechanical Keycap Set', price: '₹2,499' },
              { name: 'USB-C Studio Hub', price: '₹3,899' },
              { name: 'Desk Acoustic Mat', price: '₹1,299' },
              { name: 'Aluminum Stand', price: '₹2,999' },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-xl bg-white/85 border border-[#D2D2D7]/60 p-2.5 flex flex-col justify-between shadow-xs"
              >
                <div className="h-6 w-full rounded-md bg-gradient-to-r from-[#F5F5F7] to-[#EAEAEF]" />
                <div className="mt-1.5">
                  <div className="text-[10px] font-semibold text-[#1D1D1F] truncate">
                    {item.name}
                  </div>
                  <div className="text-[10px] font-mono text-[#6E6E73] tabular-nums">
                    {item.price}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="col-span-5 rounded-xl bg-[#1D1D1F] text-white p-3 flex flex-col justify-between">
            <div className="text-[10px] font-mono text-[#A1A1A6]">REDUX CART · ADMIN</div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px]">
                <span className="text-[#A1A1A6]">Items</span>
                <span className="font-mono tabular-nums">3 units</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-[#A1A1A6]">Gateway</span>
                <span className="font-mono text-[#8EC5F0]">Verified</span>
              </div>
              <div className="pt-1 border-t border-white/15 flex justify-between text-xs font-semibold">
                <span>Total</span>
                <span className="font-mono tabular-nums">₹7,697</span>
              </div>
            </div>
            <div className="h-6 rounded-full bg-[#0071E3] flex items-center justify-center text-[10px] font-medium">
              Checkout Ready
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Real-Time Chat Application
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#12141C] via-[#1C202E] to-[#151822] p-4 sm:p-5 text-white flex flex-col justify-between ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-10 w-40 h-40 rounded-full bg-[#E8E36A]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-[#8EC5F0]/25 blur-3xl"
      />

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#A1A1A6]">
        <span className="inline-flex items-center gap-1.5 text-white">
          <MessageSquare className="w-3.5 h-3.5 text-[#E8E36A]" aria-hidden="true" />
          Socket.io Rooms
        </span>
        <span className="inline-flex items-center gap-1 text-[#8EC5F0]">
          <Users className="w-3.5 h-3.5" aria-hidden="true" />
          12 Online
        </span>
      </div>

      <div className="relative z-10 grid grid-cols-12 gap-3 my-2 flex-1 items-stretch">
        <div className="col-span-4 rounded-xl bg-white/8 border border-white/10 p-2.5 flex flex-col gap-2">
          <div className="text-[10px] font-mono text-[#A1A1A6]">ACTIVE THREADS</div>
          {[
            { name: 'Aryan B.', status: 'Online' },
            { name: 'Dev Team', status: '3 new' },
            { name: 'API Alerts', status: 'Synced' },
          ].map((user) => (
            <div
              key={user.name}
              className="rounded-lg bg-white/8 px-2 py-1.5 flex items-center justify-between"
            >
              <span className="text-[10px] font-medium text-white truncate">{user.name}</span>
              <span className="text-[9px] font-mono text-[#8EC5F0]">{user.status}</span>
            </div>
          ))}
        </div>

        <div className="col-span-8 rounded-xl bg-white/6 border border-white/10 p-3 flex flex-col justify-between gap-2">
          <div className="flex flex-col gap-1.5 text-[10px]">
            <div className="self-start max-w-[85%] rounded-2xl rounded-bl-sm bg-white/12 px-3 py-1.5 text-white/90">
              JWT handshake verified on Socket.io room #mern-core.
            </div>
            <div className="self-end max-w-[85%] rounded-2xl rounded-br-sm bg-[#0071E3] px-3 py-1.5 text-white">
              Real-time notifications &amp; online tracking are live!
            </div>
          </div>

          <div className="flex items-center justify-between rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[10px] text-[#A1A1A6]">
            <span>Type a message...</span>
            <span className="font-mono text-white">WS 18ms</span>
          </div>
        </div>
      </div>
    </div>
  );
}
