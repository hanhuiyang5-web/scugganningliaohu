import React from 'react';

const RoleNav = () => {
  const roles = [
    // 前三个用白色背景，玫瑰色文字 (Elegant Style)
    { title: "Caregiver", desc: "Support for loved ones", bg: "bg-white", text: "text-modern-rose" },
    { title: "Healthcare Pro", desc: "Resources & Training", bg: "bg-modern-rose", text: "text-white" },
    { title: "Patient", desc: "Care options for you", bg: "bg-white", text: "text-modern-rose" },
    // 最后一个用玫瑰色背景，白色文字 (Emphasis)
    { title: "Volunteer", desc: "Join us today", bg: "bg-modern-rose", text: "text-white" },
  ];

  return (
    <div className="container mx-auto px-4 -mt-16 relative z-30">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {roles.map((role, index) => (
          <div key={index} className={`${role.bg} ${role.text} p-8 rounded-lg text-center shadow-lg cursor-pointer hover:shadow-xl transition-all hover:-translate-y-2 group`}>
            <h3 className="text-xl font-bold mb-2">{role.title}</h3>
            <p className="text-sm opacity-80 mb-4">{role.desc}</p>
            {/* 按钮边框逻辑：如果是白色卡片用玫瑰边框，如果是玫瑰卡片用白色边框 */}
            <span className={`inline-block border px-4 py-1 rounded-full text-xs transition-colors ${role.bg === 'bg-white' ? 'border-modern-rose text-modern-rose' : 'border-white text-white'}`}>
              View Guide
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoleNav;