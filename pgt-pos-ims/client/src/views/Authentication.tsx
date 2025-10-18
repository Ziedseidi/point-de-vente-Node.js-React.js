import { useState } from 'react';
import { SubmitErrorHandler, SubmitHandler, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import DynamicForm from '../components/forms/DynamicForm';
import SubmitBtn from '../components/forms/SubmitBtn';
import Cookies from 'js-cookie';
import loginBg from '../views/login-bg.png'; // image à droite

const Authentication = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  // fields for authentication
  const fields = [
    { id: 'email', label: 'Email ', required: true },
    { id: 'password', label: 'Password', required: true, type: 'password' },
  ];

  // On submit function
  const onSubmit = async (data: any) => {
    console.log('Données envoyées:', data);
    try {
      const response = await fetch('http://localhost:4000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (responseData.message === 'Utilisateur désactivé') {
        setError("Votre compte a été désactivé. Contactez l'administrateur.");
        return;
      }

      if (responseData.needsActivation) {
        navigate('/confirmation', { state: { email: data.email } });
        return;
      }

      if (!response.ok) {
        throw new Error(responseData.message || 'Email ou mot de passe incorrect');
      }

      console.log('Connexion réussie:', responseData);
      Cookies.set('token', responseData.token);
      navigate('/dashboard');
    } catch (error: any) {
      console.error('Erreur lors de la connexion :', error);
      setError(error.message || 'Erreur lors de la connexion');
    }
  };

  return (
    <section className="min-h-screen flex flex-col md:flex-row">
      {/* Formulaire à gauche */}
      <div className="flex-1 flex items-center justify-center p-6 bg-gray-50 dark:bg-gray-900">
        <div className="w-full max-w-md bg-white rounded-lg shadow p-6 xl:p-8 bg-opacity-90">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Login to your account
          </h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 md:space-y-6">
            <DynamicForm
              fields={fields}
              register={register}
              errors={errors}
              layout="stacked"
              onSubmit={function (
                onValid: SubmitHandler<any>,
                onInvalid?: SubmitErrorHandler<any> | undefined
              ): (e?: React.BaseSyntheticEvent) => Promise<void> {
                throw new Error('Function not implemented.');
              }}
            />

            <div className="flex items-center justify-between">
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="remember"
                    aria-describedby="remember"
                    type="checkbox"
                    className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-primary-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-primary-600 dark:ring-offset-gray-800"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="remember" className="text-gray-500 dark:text-gray-300">
                    Remember me
                  </label>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/verify-email')}
                className="text-sm font-medium text-primary-600 hover:underline dark:text-primary-500"
              >
                Forget Password?
              </button>
            </div>

            {error && <span className="text-red-500">{error}</span>}

            <SubmitBtn buttonText="Login" />
          </form>
        </div>
      </div>

      {/* Image à droite */}
      <div className="flex-1 hidden md:flex items-center justify-center">
        <img
          src={loginBg}
          alt="Login Illustration"
          className="object-cover w-full h-full rounded-l-lg"
        />
      </div>
    </section>
  );
};

export default Authentication;
