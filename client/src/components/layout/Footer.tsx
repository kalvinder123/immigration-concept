import Container from "./Container";
export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-20">
      <Container className="py-16 grid grid-cols-2 md:grid-cols-4 gap-10 text-sm">
        <div>
          <h4 className="font-semibold text-white mb-4">
            Company
          </h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">About</a></li>
            <li><a href="#" className="hover:text-white">Careers</a></li>
            <li><a href="#" className="hover:text-white">Press</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">
            Services
          </h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Family Visa</a></li>
            <li><a href="#" className="hover:text-white">Green Card</a></li>
            <li><a href="#" className="hover:text-white">Citizenship</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">
            Resources
          </h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Blog</a></li>
            <li><a href="#" className="hover:text-white">Guides</a></li>
            <li><a href="#" className="hover:text-white">Help Center</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">
            Legal
          </h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Privacy</a></li>
            <li><a href="#" className="hover:text-white">Terms</a></li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-slate-800">
        <Container className="py-6 text-xs text-slate-500">
          © {new Date().getFullYear()} Immigration. All rights reserved.
        </Container>
      </div>
    </footer>
  );
}