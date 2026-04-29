import PropTypes from 'prop-types';
import { useCountUp } from '../../hooks/useCountUp';

export default function CountUp({ end, suffix = '', prefix = '', duration = 2000 }) {
  const { count, ref } = useCountUp(end, duration);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

CountUp.propTypes = {
  end: PropTypes.number.isRequired,
  suffix: PropTypes.string,
  prefix: PropTypes.string,
  duration: PropTypes.number,
};
