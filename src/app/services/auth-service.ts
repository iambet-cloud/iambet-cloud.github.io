import { Injectable } from '@angular/core';
import { Usuario } from '../models/usuario';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private usuariosKey = 'usuarios';
    private sesionKey = 'usuarioActivo';

    registrar(usuario: Usuario): boolean {
        const usuarios = this.obtenerUsuarios();
        const existe = usuarios.some( u => u.correo === usuario.correo);
        if (existe) {
            return false;
        }
        usuarios.push(usuario);
        localStorage.setItem(this.usuariosKey, JSON.stringify(usuarios));
        return true;
    }

    login(correo: string, password: string): boolean {
        const usuarios = this.obtenerUsuarios();
        const usuario = usuarios.find( u => u.correo === correo &&
             u.password === password);
        if(!usuario){
            return false;
        }
        localStorage.setItem(this.sesionKey, JSON.stringify({
            nombre: usuario.nombre, 
            correo: usuario.correo
        }))
        return true;
    }

    obtenerUsuarios(): Usuario[] {
        return JSON.parse(localStorage.getItem(this.usuariosKey) || '[]');
    }

    obtenerSesion() {
        return JSON.parse(localStorage.getItem(this.sesionKey) || 'null');
    }

    cerrarSesion() {
        localStorage.removeItem(this.sesionKey);
    }
}
