import ProfileCard from './components/ProfileCard/ProfileCard';
import Resume from './components/Resume';
import './App.css';
import './resume.css';

const cardProps = {
  name: 'Jatin Sachdeva',
  title: 'Software Developer',
  avatarUrl: '/profile.png',
  iconUrl: '/tech-icons-pattern.svg',
  showUserInfo: false,
  enableTilt: true,
  enableMobileTilt: false,
  behindGlowColor: 'rgba(125, 190, 255, 0.67)',
  behindGlowEnabled: true,
  innerGradient: 'linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)',
  onContactClick: () => {
    window.location.href = 'mailto:sachdevajatin45@gmail.com';
  },
};

export default function App() {
  return (
    <>
      <div className="toolbar no-print">
        <button type="button" onClick={() => window.print()}>
          Download PDF
        </button>
      </div>

      <div
        className="page-background screen-only"
        aria-hidden="true"
        style={{ backgroundImage: "url('/sand-bg.png')" }}
      />

      <div className="page-layout">
        <aside className="profile-card-col screen-only">
          <ProfileCard {...cardProps} className="profile-card-side" />
        </aside>

        <Resume />

        <aside className="profile-card-col screen-only">
          <ProfileCard {...cardProps} className="profile-card-side" />
        </aside>
      </div>
    </>
  );
}
