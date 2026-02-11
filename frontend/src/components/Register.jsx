import { useState } from 'react';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    controlNumber: '',
    email: '',
    password: ''
  });

  const { controlNumber, email, password } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    
    // Validación lógica del ITL
    const expectedEmail = `alu.${controlNumber}@correo.itlalaguna.edu.mx`;
    if (email.toLowerCase() !== expectedEmail.toLowerCase()) {
      alert("El correo debe ser institucional: alu.[número]@correo.itlalaguna.edu.mx");
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', formData);
      alert(res.data.msg);
    } catch (err) {
      alert(err.response.data.msg || "Error al registrar");
    }
  };

  return (
    <div className="register-container">
      <h2>Registro de Alumnos - Créditos Complementarios</h2>
      <form onSubmit={onSubmit}>
        <input type="text" placeholder="Número de Control" name="controlNumber" value={controlNumber} onChange={onChange} required />
        <input type="email" placeholder="Correo Institucional" name="email" value={email} onChange={onChange} required />
        <input type="password" placeholder="Contraseña" name="password" value={password} onChange={onChange} required />
        <button type="submit">Registrarse</button>
      </form>
    </div>
  );
};

export default Register;