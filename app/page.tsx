import Sidebar from './Sidebar';
import Feed from './Feed';
import RightPanel from './RightPanel';

export default function Home() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-black text-white">
      <Sidebar />
      <Feed />
      <RightPanel />
    </div>
  );
}
