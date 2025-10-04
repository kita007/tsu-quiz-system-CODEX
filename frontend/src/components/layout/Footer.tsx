const Footer = () => (
  <footer className="border-t border-slate-200 bg-white">
    <div className="mx-auto flex max-w-content flex-col gap-4 px-4 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
      <p>© {new Date().getFullYear()} ติวสอบ มสธ. สงวนลิขสิทธิ์</p>
      <div className="flex items-center gap-4">
        <a href="#features" className="hover:text-primary">
          จุดเด่น
        </a>
        <a href="#pricing" className="hover:text-primary">
          แผนการใช้งาน
        </a>
        <a href="#contact" className="hover:text-primary">
          ติดต่อเรา
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
