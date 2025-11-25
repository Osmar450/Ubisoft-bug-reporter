import React, { useState } from 'react';
import { IonContent, IonPage, IonIcon, IonToast, IonCheckbox } from '@ionic/react';
import { useApp } from '../context/AppContext';
import { useHistory } from 'react-router-dom';
import { logIn, eye, eyeOff } from 'ionicons/icons';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Shield, CheckCircle } from 'lucide-react';

const Login: React.FC = () => {
  const { login } = useApp();
  const history = useHistory();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const validateEmail = (value: string) => {
    if (!value) {
      setEmailError('');
      return false;
    }
    if (!value.includes('@')) {
      setEmailError('Debe incluir @');
      return false;
    }
    if (!value.endsWith('@ubisoft.com')) {
      setEmailError('Debe ser correo @ubisoft.com');
      return false;
    }
    setEmailError('');
    return true;
  };

  const validatePassword = (value: string) => {
    if (!value) {
      setPasswordError('');
      return false;
    }
    if (value.length < 6) {
      setPasswordError('Mínimo 6 caracteres');
      return false;
    }
    setPasswordError('');
    return true;
  };

  const handleLogin = async () => {
    const emailValid = validateEmail(email);
    const passwordValid = validatePassword(password);

    if (!emailValid || !passwordValid) {
      setError('Por favor completa todos los campos correctamente');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    login(email, rememberMe);
    setIsLoading(false);
    history.replace('/dashboard');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <IonPage>
      <IonContent className="ion-padding bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
        {/* Animated background particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              animate={{
                y: [null, Math.random() * window.innerHeight],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
        </div>

        <div className="min-h-screen flex flex-col justify-center px-6 pb-10 text-white relative z-10">
          {/* Logo and Title */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-10 text-center"
          >
            <motion.div
              animate={{
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="inline-block mb-4"
            >
              <Gamepad2 size={64} className="text-ubisoft-blue" />
            </motion.div>
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              Ubisoft QA Tracker
            </h1>
            <p className="text-sm text-gray-400 mt-2 flex items-center justify-center gap-2">
              <Shield size={14} />
              Acceso interno para testers y QA leads
            </p>
          </motion.div>

          {/* Login Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-800/50 backdrop-blur-xl rounded-3xl border border-gray-700/50 p-8 space-y-6 shadow-2xl"
          >
            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-300 flex items-center gap-2">
                Correo corporativo
                {email && !emailError && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    <CheckCircle size={14} className="text-green-400" />
                  </motion.span>
                )}
              </label>
              <div className={`bg-gray-900/50 rounded-xl border-2 transition-all ${emailError ? 'border-red-500' : email ? 'border-green-500' : 'border-gray-700'
                } focus-within:border-ubisoft-blue`}>
                <input
                  type="email"
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value);
                    validateEmail(e.target.value);
                  }}
                  onKeyPress={handleKeyPress}
                  className="w-full bg-transparent px-4 py-4 text-sm focus:outline-none"
                  placeholder="nombre.apellido@ubisoft.com"
                />
              </div>
              <AnimatePresence>
                {emailError && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-xs text-red-400"
                  >
                    {emailError}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-300 flex items-center gap-2">
                Contraseña
                {password && !passwordError && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    <CheckCircle size={14} className="text-green-400" />
                  </motion.span>
                )}
              </label>
              <div className={`bg-gray-900/50 rounded-xl border-2 transition-all ${passwordError ? 'border-red-500' : password ? 'border-green-500' : 'border-gray-700'
                } focus-within:border-ubisoft-blue flex items-center`}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => {
                    setPassword(e.target.value);
                    validatePassword(e.target.value);
                  }}
                  onKeyPress={handleKeyPress}
                  className="flex-1 bg-transparent px-4 py-4 text-sm focus:outline-none"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="px-4 text-gray-400 hover:text-white transition-colors"
                >
                  <IonIcon icon={showPassword ? eyeOff : eye} />
                </button>
              </div>
              <AnimatePresence>
                {passwordError && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-xs text-red-400"
                  >
                    {passwordError}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <IonCheckbox
                checked={rememberMe}
                onIonChange={e => setRememberMe(e.detail.checked)}
                className="w-5 h-5"
              />
              <label className="text-sm text-gray-300">Recordar mi sesión</label>
            </div>

            {/* Login Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleLogin}
              disabled={isLoading || !!emailError || !!passwordError || !email || !password}
              className="w-full h-14 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-sm font-bold flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(0,145,242,0.4)] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                />
              ) : (
                <>
                  <span>Iniciar sesión</span>
                  <IonIcon icon={logIn} />
                </>
              )}
            </motion.button>

            <p className="text-xs text-gray-500 text-center leading-relaxed pt-2">
              Uso exclusivo interno de Ubisoft Entertainment.<br />
              El acceso es monitoreado y registrado.
            </p>
          </motion.div>

          {/* Footer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-xs text-gray-600 text-center mt-8"
          >
            © 2025 Ubisoft Entertainment. Todos los derechos reservados.
          </motion.p>
        </div>

        <IonToast
          isOpen={!!error}
          onDidDismiss={() => setError('')}
          message={error}
          duration={3000}
          position="top"
          color="danger"
        />
      </IonContent>
    </IonPage>
  );
};

export default Login;
