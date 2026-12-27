import type { Case } from '../../game/types'
import { ev } from './evidence'

export const osrodek300Procent: Case = {
  id: 'osrodek-300-procent',
  title: '„Przestępczość wzrosła o 300%”',
  brief: 'Ten wpis nakręca niechęć do mieszkańców ośrodka na Zawierzbiu. Autor powołuje się na dane policji i nawet pokazuje obliczenia. Zajrzyj do tych danych: ile to jest naprawdę i kiedy się zdarzyło.',
  claim: 'Sprawdź, czy po otwarciu ośrodka przestępczość na Zawierzbiu wzrosła o 300%.',
  material: { kind: 'post', platform: 'Facebook', author: 'Bezpieczny Kamieniec', posted: '8 godz.', url: 'www.facebook.com/bezpieczny.kamieniec/posts/1520', text: 'Przestępczość na Zawierzbiu wzrosła o 300% po otwarciu ośrodka dla cudzoziemców! Oficjalne dane policji. Kto za to odpowie?', reactions: 3800, comments: 1700 },
  difficulty: 3,
  tags: ['male-liczby', 'liczby'],
  correctVerdict: 'manipulacja',
  evidence: [
    ev('osrodek-rowery', 'google-search', 'trafny', 'Dane policji: chodzi o kradzieże rowerów, wzrost z 1 do 4', 'Trzy rowery więcej to nie „fala przestępczości”.', 'strona:policja/zawierzbie:rowery'),
    ev('osrodek-daty', 'google-search', 'trafny', 'Trzy z czterech kradzieży były przed 1 września, czyli przed otwarciem ośrodka', 'Mieszkańcy ośrodka nie mogli mieć z nimi nic wspólnego.', 'strona:policja/zawierzbie:daty'),
    ev('osrodek-razem', 'google-search', 'trafny', 'Wszystkich przestępstw w dzielnicy było mniej: 43 zamiast 58', 'Przestępczość na Zawierzbiu spadła, a nie wzrosła.', 'strona:policja/zawierzbie:razem'),
    ev('osrodek-sprawca', 'google-search', 'slaby', 'Dwa rowery ukradł mieszkaniec Kamieńca', 'Wyjaśnia dwie z czterech kradzieży, więc nie całą sprawę.', 'strona:policja/rowery-zatrzymany:sprawca'),
    ev('osrodek-300', 'calculator', 'bledny', 'Kalkulator: z 1 do 4 to naprawdę +300%', 'Rachunek jest dobry, ale przy tak małych liczbach procent nic nie mówi.', 'kalkulator:300-procent'),
    ev('osrodek-borowiec', 'google-search', 'bledny', 'Artykuł o bójce przed ośrodkiem w Borowcu', 'Inne miasto, inny rok i inne zdarzenie.', 'strona:swiat-w-skrocie.pl/bojka-borowiec:lead'),
  ],
  explanation: 'To manipulacja: „300%” to trzy skradzione rowery więcej, w dodatku większość zniknęła przed otwarciem ośrodka. Ogólna liczba przestępstw spadła. Procent wybrano po to, żeby straszył.',
  tip: 'Widzisz wielki procent? Zapytaj, z ilu do ilu. Potem sprawdź daty: coś, co zdarzyło się wcześniej, nie może być skutkiem.',
  timeLimitSec: 420,
  virality: { shares: 5100, perMinute: 350 },
}
