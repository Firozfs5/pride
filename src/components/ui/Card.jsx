import { motion } from 'framer-motion';
import PropTypes from 'prop-types';
import { cn } from '../../utils/cn';

export default function Card({ children, className = '', layoutId, ...props }) {
  const Component = layoutId ? motion.div : motion.div;
  return (
    <Component
      layoutId={layoutId}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={cn('card-base', className)}
      {...props}
    >
      {children}
    </Component>
  );
}

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  layoutId: PropTypes.string,
};
