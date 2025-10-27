"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "lucide-react"

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const { login, signup } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  // Login form state
  const [loginEmail, setLoginEmail] = useState("")
  const [loginPassword, setLoginPassword] = useState("")

  // Signup form state
  const [signupName, setSignupName] = useState("")
  const [signupEmail, setSignupEmail] = useState("")
  const [signupPassword, setSignupPassword] = useState("")
  const [signupCity, setSignupCity] = useState("")
  const [signupDateOfBirth, setSignupDateOfBirth] = useState("")
  const [signupNationality, setSignupNationality] = useState<"congolese" | "foreign">("congolese")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    const success = await login(loginEmail, loginPassword)

    if (success) {
      onSuccess()
      onClose()
    } else {
      setError("Email ou mot de passe incorrect")
    }

    setIsLoading(false)
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    const success = await signup({
      name: signupName,
      email: signupEmail,
      password: signupPassword,
      city: signupCity,
      dateOfBirth: signupDateOfBirth,
      nationality: signupNationality,
    })

    if (success) {
      onSuccess()
      onClose()
    } else {
      setError("Cet email est déjà utilisé")
    }

    setIsLoading(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] max-w-[95vw] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl font-bold text-center">Bienvenue sur E-Pocket</DialogTitle>
          <DialogDescription className="text-center text-sm sm:text-base">
            Créez un compte ou connectez-vous pour accéder aux informations des ambassades
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="signup" className="w-full">
          <TabsList className="grid w-full grid-cols-2 h-auto">
            <TabsTrigger value="signup" className="text-xs sm:text-sm py-2">
              Créer un compte
            </TabsTrigger>
            <TabsTrigger value="login" className="text-xs sm:text-sm py-2">
              Se connecter
            </TabsTrigger>
          </TabsList>

          <TabsContent value="signup" className="space-y-3 sm:space-y-4">
            <form onSubmit={handleSignup} className="space-y-3 sm:space-y-4">
              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="signup-name" className="text-sm">
                  Nom complet
                </Label>
                <Input
                  id="signup-name"
                  type="text"
                  placeholder="Jean Dupont"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  required
                  className="h-10 sm:h-11 text-sm sm:text-base"
                />
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="signup-email" className="text-sm">
                  Email
                </Label>
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="jean@example.com"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  required
                  className="h-10 sm:h-11 text-sm sm:text-base"
                />
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="signup-password" className="text-sm">
                  Mot de passe
                </Label>
                <Input
                  id="signup-password"
                  type="password"
                  placeholder="••••••••"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  required
                  minLength={6}
                  className="h-10 sm:h-11 text-sm sm:text-base"
                />
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="signup-city" className="text-sm">
                  Ville
                </Label>
                <Input
                  id="signup-city"
                  type="text"
                  placeholder="Paris"
                  value={signupCity}
                  onChange={(e) => setSignupCity(e.target.value)}
                  required
                  className="h-10 sm:h-11 text-sm sm:text-base"
                />
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="signup-dob" className="text-sm">
                  Date de naissance
                </Label>
                <div className="relative">
                  <Input
                    id="signup-dob"
                    type="date"
                    value={signupDateOfBirth}
                    onChange={(e) => setSignupDateOfBirth(e.target.value)}
                    required
                    className="h-10 sm:h-11 text-sm sm:text-base"
                  />
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <Label className="text-sm">Nationalité</Label>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="nationality"
                      value="congolese"
                      checked={signupNationality === "congolese"}
                      onChange={(e) => setSignupNationality("congolese")}
                      className="w-4 h-4"
                    />
                    <span className="text-sm sm:text-base">Congolais(e)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="nationality"
                      value="foreign"
                      checked={signupNationality === "foreign"}
                      onChange={(e) => setSignupNationality("foreign")}
                      className="w-4 h-4"
                    />
                    <span className="text-sm sm:text-base">Étranger(ère)</span>
                  </label>
                </div>
              </div>

              {error && <p className="text-sm text-red-500 text-center">{error}</p>}

              <Button type="submit" className="w-full h-10 sm:h-11 text-sm sm:text-base" disabled={isLoading}>
                {isLoading ? "Création..." : "Créer mon compte"}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="login" className="space-y-3 sm:space-y-4">
            <form onSubmit={handleLogin} className="space-y-3 sm:space-y-4">
              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="login-email" className="text-sm">
                  Email
                </Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="jean@example.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                  className="h-10 sm:h-11 text-sm sm:text-base"
                />
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="login-password" className="text-sm">
                  Mot de passe
                </Label>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                  className="h-10 sm:h-11 text-sm sm:text-base"
                />
              </div>

              {error && <p className="text-sm text-red-500 text-center">{error}</p>}

              <Button type="submit" className="w-full h-10 sm:h-11 text-sm sm:text-base" disabled={isLoading}>
                {isLoading ? "Connexion..." : "Se connecter"}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
