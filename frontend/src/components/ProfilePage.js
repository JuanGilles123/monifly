import React, { useState } from 'react';
import { MoniFlyLogo } from './Logo';

const UserCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full text-gray-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0012 11z" clipRule="evenodd" /></svg>;

export default function ProfilePage({ user, navigateToDashboard }) {
  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email);
  const [profilePicture, setProfilePicture] = useState(null);
  const [preview, setPreview] = useState(user.profile_picture_url || null);

  const handlePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePicture(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSaveChanges = (e) => {
    e.preventDefault();
    // Lógica para guardar cambios (se implementará en el siguiente paso)
    console.log({ username, email, profilePicture });
    alert("Funcionalidad de guardar en construcción.");
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white/20 backdrop-blur-xl rounded-2xl shadow-lg p-8">
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
          <div className="w-24 h-24 rounded-full bg-white/50 overflow-hidden ring-2 ring-white/50">
            {preview ? <img src={preview} alt="Vista previa" className="w-full h-full object-cover" /> : <UserCircleIcon />}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800 text-center sm:text-left">{user.username}</h1>
            <label htmlFor="profile-picture-upload" className="text-sm text-monifly-dark-teal hover:underline cursor-pointer text-center sm:text-left block">
              Cambiar foto
            </label>
            <input id="profile-picture-upload" type="file" className="hidden" onChange={handlePictureChange} />
          </div>
        </div>

        <form onSubmit={handleSaveChanges} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Nombre de usuario</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="mt-1 w-full p-3 bg-white/50 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-monifly-light-blue" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Correo electrónico</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full p-3 bg-white/50 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-monifly-light-blue" />
          </div>
          <div className="flex flex-col sm:flex-row justify-end items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
            <button type="button" onClick={navigateToDashboard} className="w-full sm:w-auto px-6 py-2 text-gray-700 bg-white/50 rounded-lg hover:bg-white/80 border border-white/30">
              Cancelar
            </button>
            <button type="submit" className="w-full sm:w-auto px-6 py-2 text-white bg-monifly-dark-teal rounded-lg hover:opacity-90">
              Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}