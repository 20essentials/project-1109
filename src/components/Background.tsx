import '@/styles/Background.css';
import RippleLoader from '@/components/RippleLoader';

export const Background = () => {
  return (
    <div className='background-effect'>
      <RippleLoader />;
    </div>
  );
};
