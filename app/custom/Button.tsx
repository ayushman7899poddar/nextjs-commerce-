import React from 'react';
import classNames from 'classnames';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled,
  ...rest
}) => {
  const baseClasses = 'rounded font-medium focus:outline-none transition cursor-pointer';
  const sizeClasses = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-5 py-3 text-lg',
  };
  const variantClasses = {
    primary: '!w-fit !rounded-[18px] px-4 bg-purple-800  hover:bg-purple-900',
    secondary: '!w-fit !rounded-[18px] px-4 bg-purple-800  hover:bg-purple-900',
    outline: ' !w-fit !rounded-[18x] px-5 border  text-gray-700',
  };

  const finalClass = classNames(
    baseClasses,
    sizeClasses[size],
    variantClasses[variant],
    {
      'w-full': fullWidth,
      '': loading || disabled,
    }
  );

  return (
    <button className={finalClass} disabled={disabled || loading} {...rest}>
      {loading ? 'Loading...' : children}
    </button>
  );
};

export default Button;
