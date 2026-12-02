import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Droplets, UserPlus, Eye, EyeOff } from "lucide-react";
import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { register } from "../services/auth";

export default function RegisterPage({ onLogin }: { onLogin: () => void }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<'Usuario' | 'Editor'>('Usuario');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (!name || !email || !password) {
      setError("Completa todos los campos.");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    setLoading(true);
    try {
      const res = await register(name, email, password, role);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/");
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al registrar. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel - Branding */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-foreground text-background p-12">
        <div className="flex items-center gap-2">
          <Droplets className="w-6 h-6 text-accent" />
          <span
            className="text-3xl font-black tracking-tight"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            LA<span className="text-accent">BANDERA</span>
          </span>
        </div>
        <div>
          <p className="font-mono text-xs text-muted-foreground tracking-widest mb-6">
            PERIODISMO · TRANSPARENCIA · MÉXICO
          </p>
          <h2
            className="text-5xl font-black leading-tight mb-6"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            ÚNETE AL
            <br />
            <span className="text-accent">EQUIPO</span>
            <br />
            DE INVESTIGACIÓN
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-xs" style={{ fontFamily: "'Lora', serif" }}>
            Regístrate para acceder a la sala de redacción y publicar investigaciones.
          </p>
        </div>
        <div className="border-t border-muted pt-6">
          <p className="font-mono text-xs text-muted-foreground">
            ¿Ya tienes cuenta? <Link to="/login" className="text-accent hover:underline">Inicia sesión</Link>
          </p>
        </div>
      </div>

      {/* Right panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <Card className="w-full max-w-sm">
          <CardHeader className="space-y-1">
            <div className="lg:hidden flex items-center gap-2 mb-4">
              <Droplets className="w-5 h-5 text-accent" />
              <span
                className="text-2xl font-black"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                LA<span className="text-accent">BANDERA</span>
              </span>
            </div>
            <CardTitle className="text-3xl font-black" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              REGISTRO
            </CardTitle>
            <CardDescription className="font-mono text-xs tracking-widest">
              NUEVO PERIODISTA
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="space-y-2">
                <label htmlFor="register-name" className="font-mono text-xs tracking-widest text-muted-foreground">
                  NOMBRE COMPLETO
                </label>
                <Input
                  id="register-name"
                  type="text"
                  placeholder="Tu nombre"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="register-email" className="font-mono text-xs tracking-widest text-muted-foreground">
                  CORREO ELECTRÓNICO
                </label>
                <Input
                  id="register-email"
                  type="email"
                  placeholder="tu.nombre@labandera.mx"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="register-password" className="font-mono text-xs tracking-widest text-muted-foreground">
                  CONTRASEÑA
                </label>
                <div className="relative">
                  <Input
                    id="register-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="register-role" className="font-mono text-xs tracking-widest text-muted-foreground">
                  TIPO DE CUENTA
                </label>
                <select
                  id="register-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value as 'Usuario' | 'Editor')}
                  className="flex h-9 w-full min-w-0 rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="Usuario">Lector — solo lectura</option>
                  <option value="Editor">Editor — puede publicar</option>
                </select>
              </div>

              {error && (
                <p className="font-mono text-xs text-accent" role="alert">{error}</p>
              )}

              <Button
                type="submit"
                className="w-full"
                disabled={loading}
              >
                {loading ? (
                  <span className="animate-pulse">CREANDO CUENTA...</span>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" />
                    REGISTRARSE
                  </>
                )}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex justify-center">
            <p className="font-mono text-xs text-muted-foreground text-center">
              ¿Ya tienes cuenta? <Link to="/login" className="text-primary hover:underline">Inicia sesión</Link>.
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
