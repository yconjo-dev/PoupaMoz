import { useState } from 'react'
import { useStore } from '@/store/useStore'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Label } from '@/components/ui/Label'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { CURRENCY_OPTIONS } from '@/lib/constants'
import { Settings as SettingsIcon } from 'lucide-react'

export function Settings() {
  const { currency, theme, setCurrency, setTheme } = useStore()
  const [localCurrency, setLocalCurrency] = useState(currency)
  const [localTheme, setLocalTheme] = useState(theme)

  const handleSave = () => {
    setCurrency(localCurrency)
    setTheme(localTheme)
    
    if (localTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Configurações
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Personalize a sua experiência PoupaMoz
        </p>
      </div>

      <div className="max-w-2xl">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Preferências Gerais</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Currency */}
            <div className="space-y-2">
              <Label htmlFor="currency">Moeda Principal</Label>
              <Select
                id="currency"
                value={localCurrency}
                onChange={(e) => setLocalCurrency(e.target.value)}
              >
                {CURRENCY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Selecione a moeda principal para exibição de valores
              </p>
            </div>

            {/* Theme */}
            <div className="space-y-2">
              <Label htmlFor="theme">Tema</Label>
              <Select
                id="theme"
                value={localTheme}
                onChange={(e) => setLocalTheme(e.target.value as 'light' | 'dark')}
              >
                <option value="light">Claro</option>
                <option value="dark">Escuro</option>
              </Select>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Escolha entre o tema claro ou escuro
              </p>
            </div>

            <div className="pt-4">
              <Button onClick={handleSave}>Guardar Alterações</Button>
            </div>
          </CardContent>
        </Card>

        {/* About */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Sobre o PoupaMoz</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <SettingsIcon className="h-12 w-12 text-primary" />
                <div>
                  <h3 className="font-semibold text-lg">PoupaMoz</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Versão 1.0.0</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Dashboard de gestão financeira pessoal desenvolvido especialmente para o contexto
                moçambicano. Gerencie suas despesas, receitas, metas de poupança e xitiqu es de
                forma simples e intuitiva.
              </p>
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  🇲🇿 Feito com ❤️ na DevStack
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
