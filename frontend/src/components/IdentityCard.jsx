export default function IdentityCard({ data }) {
  const { user_id, email_id, college_roll_number } = data;
  return (
    <div className="bg-[#004DA8] rounded-2xl p-6 shadow-lg text-white flex flex-col md:flex-row gap-6 items-center justify-between overflow-hidden relative">
      {/* Decorative accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
      
      <div className="relative z-10 w-full md:w-auto">
        <h3 className="text-xs uppercase tracking-widest text-[#99C2FF] font-black mb-1">User Identity</h3>
        <p className="text-2xl font-bold">
          {user_id}
        </p>
      </div>
      <div className="flex gap-6 md:gap-10 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 md:border-l border-[#003882] pt-4 md:pt-0 md:pl-10 relative z-10">
        <div>
          <p className="text-xs text-[#99C2FF] mb-1">Email Address</p>
          <p className="text-sm font-semibold">{email_id}</p>
        </div>
        <div>
          <p className="text-xs text-[#99C2FF] mb-1">Roll Number</p>
          <p className="text-sm font-semibold">{college_roll_number}</p>
        </div>
      </div>
    </div>
  );
}
