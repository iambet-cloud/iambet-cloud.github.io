import { Injectable, signal } from '@angular/core';
import { Usuario } from '../models/usuario';

export interface UsuarioSesion {
  nombre: string;
  correo: string;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private usuariosKey = 'usuarios';
    private sesionKey = 'usuarioActivo';

    sesion = signal<UsuarioSesion | null>(this.obtenerSesionLocal());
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
         const sesion: UsuarioSesion = {
            nombre: usuario.nombre,
            correo: usuario.correo
        };
        localStorage.setItem(this.sesionKey, JSON.stringify(sesion));
        this.sesion.set(sesion);
        return true;
    }

    obtenerUsuarios(): Usuario[] {
        return JSON.parse(localStorage.getItem(this.usuariosKey) || '[]');
    }

    private obtenerSesionLocal(): UsuarioSesion | null {
        try {
            return JSON.parse(localStorage.getItem(this.sesionKey) || 'null');
        } catch {
            return null;
        }
    }

    obtenerSesion() {
        return JSON.parse(localStorage.getItem(this.sesionKey) || 'null');
    }

    estaAutenticado(): boolean {
        return this.sesion() != null;
    }

    cerrarSesion() {
        localStorage.removeItem(this.sesionKey);
        this.sesion.set(null);
    }
}
