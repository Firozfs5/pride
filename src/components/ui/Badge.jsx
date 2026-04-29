import PropTypes from 'prop-types';
import { cn } from '../../utils/cn';

const badgeVariants = {
  default: 'bg-primary/10 text-primary dark:bg-primary-light/20 dark:text-blue-300',
  secondary: 'bg-secondary/15 text-secondary-dark',
  success: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  warning: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  danger: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export default function Badge({ children, variant = 'default', className = '' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide',
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

Badge.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['default', 'secondary', 'success', 'warning', 'danger']),
  className: PropTypes.string,
};
