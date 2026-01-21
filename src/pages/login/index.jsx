import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Checkbox } from '../../components/ui/Checkbox';
import Icon from '../../components/AppIcon';

import LoginHeader from './components/LoginHeader';
import SecurityBadges from './components/SecurityBadges';
import LoginFooter from './components/LoginFooter';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const mockCredentials = {
    email: 'john.doe@company.com',
    password: 'ExpenseBook2026!'
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.email) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleCheckboxChange = (e) => {
    setFormData(prev => ({
      ...prev,
      rememberMe: e?.target?.checked
    }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      if (
        formData?.email === mockCredentials?.email &&
        formData?.password === mockCredentials?.password
      ) {
        navigate('/dashboard');
      } else {
        setErrors({
          submit: `Invalid credentials. Please use:\nEmail: ${mockCredentials?.email}\nPassword: ${mockCredentials?.password}`
        });
        setIsLoading(false);
      }
    }, 1500);
  };

  const handleForgotPassword = () => {
    alert('Password recovery functionality would redirect to password reset flow');
  };

  const handleCreateAccount = () => {
    alert('Registration functionality would redirect to sign-up page');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <LoginHeader />
      <main className="flex-1 flex items-center justify-center px-4 py-8 md:py-12 lg:py-16">
        <div className="w-full max-w-md">
          <div className="card">
            <div className="text-center mb-6 md:mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-primary rounded-2xl mb-4 md:mb-6">
                <Icon name="Receipt" size={32} color="var(--color-primary-foreground)" className="md:w-10 md:h-10" />
              </div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                Welcome Back
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Sign in to access your expense management dashboard
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
              {errors?.submit && (
                <div className="p-3 md:p-4 bg-error/10 border border-error/20 rounded-xl flex items-start gap-3">
                  <Icon name="AlertCircle" size={20} color="var(--color-error)" className="flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm md:text-base text-error font-medium mb-1">Authentication Failed</p>
                    <p className="text-xs md:text-sm text-error/80 whitespace-pre-line break-words">
                      {errors?.submit}
                    </p>
                  </div>
                </div>
              )}

              <Input
                label="Email Address"
                type="email"
                name="email"
                placeholder="john.doe@company.com"
                value={formData?.email}
                onChange={handleInputChange}
                error={errors?.email}
                required
                disabled={isLoading}
              />

              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  value={formData?.password}
                  onChange={handleInputChange}
                  error={errors?.password}
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-[38px] p-2 text-muted-foreground hover:text-foreground transition-smooth"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  disabled={isLoading}
                >
                  <Icon name={showPassword ? 'EyeOff' : 'Eye'} size={20} />
                </button>
              </div>

              <div className="flex items-center justify-between flex-wrap gap-3">
                <Checkbox
                  label="Remember me"
                  checked={formData?.rememberMe}
                  onChange={handleCheckboxChange}
                  disabled={isLoading}
                  size="sm"
                />
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-sm md:text-base text-primary hover:text-primary/80 font-medium transition-smooth"
                  disabled={isLoading}
                >
                  Forgot Password?
                </button>
              </div>

              <Button
                type="submit"
                variant="default"
                size="lg"
                fullWidth
                loading={isLoading}
                iconName="LogIn"
                iconPosition="right"
                className="mt-6"
              >
                Sign In
              </Button>

              <div className="relative my-6 md:my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-xs md:text-sm">
                  <span className="px-4 bg-card text-muted-foreground">
                    New to ExpenseBook Pro?
                  </span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="lg"
                fullWidth
                onClick={handleCreateAccount}
                iconName="UserPlus"
                iconPosition="left"
                disabled={isLoading}
              >
                Create Account
              </Button>
            </form>

            <SecurityBadges />
          </div>

          <p className="text-center text-xs md:text-sm text-muted-foreground mt-6 md:mt-8 px-4">
            By signing in, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </main>
      <LoginFooter />
    </div>
  );
};

export default Login;