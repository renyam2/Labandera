import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Droplets, LogIn, ShieldCheck } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { login, type LoginResponse } from "../services/auth";
import { verifyTwoFactor } from "../services/totp";

export default function LoginPage({ onLogin }: { onLogin: () => void }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  // Segundo paso: el token pendiente vive SOLO en memoria (React state),
  // nunca en localStorage (Hito H5).
  const [step, setStep] = useState<"credentials" | "totp">("credentials");
  const [pendingToken, setPendingToken] = useState<string | null>(null);
  const [code, setCode] = useState("");

  const finishLogin = (token: string, user: NonNullable<LoginResponse["user"]>) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    onLogin();
    navigate("/");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Ingresa tu correo y contraseña.");
      return;
    }
    setLoading(true);
    try {
      const res = await login(email, password);
      if (res.requires2fa && res.pendingToken) {
        setPendingToken(res.pendingToken);
        setStep("totp");
      } else if (res.token && res.user) {
        finishLogin(res.token, res.user);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "No se pudo iniciar sesión.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!pendingToken) return;
    if (!/^\d{6,8}$/.test(code)) {
      setError("Ingresa el código de 6 dígitos (o un código de respaldo de 8).");
      return;
    }
    setLoading(true);
    try {
      const res = await verifyTwoFactor(pendingToken, code);
      if (res.token && res.user) {
        finishLogin(res.token, res.user);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Código incorrecto.");
    } finally {
      setLoading(false);
    }
  };

  const backToCredentials = () => {
    setStep("credentials");
    setPendingToken(null);
    setCode("");
    setError("");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-md mx-auto px-4 py-10">
        <Card>
          <CardHeader className="space-y-1">
            <div className="flex items-center gap-2">
              <Droplets className="w-6 h-6 text-accent" />
              <CardTitle className="text-3xl font-black" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                {step === "credentials" ? "INICIAR SESIÓN" : "VERIFICACIÓN 2FA"}
              </CardTitle>
            </div>
            <CardDescription className="font-mono text-xs tracking-widest">
              {step === "credentials" ? "ACCESO PERIODISTAS" : "SEGUNDO PASO"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {step === "credentials" ? (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="space-y-2">
                  <label htmlFor="login-email" className="font-mono text-xs tracking-widest text-muted-foreground">
                    CORREO
                  </label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="tu@correo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="login-password" className="font-mono text-xs tracking-widest text-muted-foreground">
                    CONTRASEÑA
                  </label>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>
                {error && (
                  <p className="font-mono text-xs text-accent" role="alert">{error}</p>
                )}
                <Button type="submit" disabled={loading} className="w-full">
                  <LogIn className="w-4 h-4" />
                  {loading ? "VERIFICANDO..." : "INICIAR SESIÓN"}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerify} className="space-y-4" noValidate>
                <div className="flex items-start gap-2 rounded-md border border-border bg-card p-3">
                  <ShieldCheck className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <p className="font-mono text-xs text-muted-foreground leading-relaxed">
                    INGRESA EL CÓDIGO DE 6 DÍGITOS DE TU APP AUTENTICADORA
                    (SMART WATCH O TELÉFONO). SI NO LA TIENES A LA MANO,
                    USA UN CÓDIGO DE RESPALDO DE 8 DÍGITOS.
                  </p>
                </div>
                <div className="space-y-2">
                  <label htmlFor="login-code" className="font-mono text-xs tracking-widest text-muted-foreground">
                    CÓDIGO
                  </label>
                  <Input
                    id="login-code"
                    type="text"
                    inputMode="numeric"
                    placeholder="000000"
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 8))}
                    required
                    minLength={6}
                    maxLength={8}
                    className="font-mono text-center text-2xl tracking-[0.5em]"
                  />
                </div>
                {error && (
                  <p className="font-mono text-xs text-accent" role="alert">{error}</p>
                )}
                <div className="flex gap-2">
                  <Button type="button" variant="outline" onClick={backToCredentials} className="flex-1">
                    VOLVER
                  </Button>
                  <Button type="submit" disabled={loading} className="flex-1">
                    <ShieldCheck className="w-4 h-4" />
                    {loading ? "VERIFICANDO..." : "VERIFICAR"}
                  </Button>
                </div>
                <p className="font-mono text-xs text-muted-foreground">
                  El token pendiente expira en 5 minutos y no se guarda en el navegador.
                </p>
              </form>
            )}
          </CardContent>
          <CardFooter>
            <p className="font-mono text-xs text-muted-foreground text-center">
              ¿No tienes cuenta?{" "}
              <a href="/register" className="text-accent hover:underline">
                REGÍSTRATE
              </a>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
