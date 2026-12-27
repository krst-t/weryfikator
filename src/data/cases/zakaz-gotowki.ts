import type { Case } from '../../game/types'
import { ev } from './evidence'

export const zakazGotowki: Case = {
  id: 'zakaz-gotowki',
  title: '„Unia zakazuje gotówki od 2027 roku”',
  brief: 'Po tym wpisie ludzie wypłacają oszczędności i trzymają je w domu. Coś w tym jest, bo o 2027 roku słyszałam już wcześniej. Znajdź przepis i przeczytaj, co naprawdę mówi.',
  claim: 'Sprawdź, czy od 2027 roku Unia Europejska zakazuje płacenia gotówką.',
  material: { kind: 'post', platform: 'Facebook', author: 'Wolna Gotówka', posted: '9 godz.', url: 'www.facebook.com/wolnagotowka/posts/2207', authorUrl: 'www.facebook.com/wolnagotowka', text: 'UNIA ZAKAZUJE GOTÓWKI OD 2027 ROKU! Wypłać oszczędności, póki możesz, potem wszystko będzie pod kontrolą!', reactions: 6300, comments: 1900 },
  difficulty: 2,
  tags: ['przekrecony-przepis', 'pieniadze'],
  correctVerdict: 'manipulacja',
  evidence: [
    ev('gotowka-limit', 'google-search', 'trafny', 'Przepis wprowadza limit 10 tys. euro na płatność gotówką w firmie, a nie zakaz', 'Zwykłych zakupów to nie dotyczy, więc „zakaz gotówki” to przekręcenie przepisu.', 'strona:eur-lex.europa.eu/2024/1624:limit', 'strona:prawo-po-ludzku.pl/limit-gotowki-2027:limit', 'google:prawo-po-ludzku.pl/limit-gotowki-2027'),
    ev('gotowka-prywatne', 'google-search', 'trafny', 'Limit nie obejmuje płatności między osobami prywatnymi', 'Nawet duże kwoty można dalej przekazywać z ręki do ręki.', 'strona:eur-lex.europa.eu/2024/1624:osoby-prywatne'),
    ev('gotowka-data', 'google-search', 'trafny', 'Przepis obowiązuje od 10 lipca 2027 roku', 'Data w poście pochodzi z prawdziwego przepisu, dlatego to Manipulacja, a nie zmyślony od zera Fałsz.', 'strona:eur-lex.europa.eu/2024/1624:data'),
    ev('gotowka-monety', 'profile-analyzer', 'slaby', 'Autor posta sprzedaje złote monety', 'Zarabia na strachu, ale to nie dowodzi, że się myli.', 'profil:facebook.com/wolnagotowka:zlote-monety'),
    ev('gotowka-szwecja', 'google-search', 'bledny', 'Sklep w Szwecji nie przyjmuje gotówki', 'To decyzja jednego sprzedawcy w innym kraju, a nie prawo Unii.', 'strona:swiat-w-skrocie.pl/szwecja:sklep'),
    ev('gotowka-spadek', 'google-search', 'bledny', 'Polacy coraz rzadziej płacą gotówką', 'To zwyczaje, a nie przepisy.', 'strona:swiat-w-skrocie.pl/polacy:spadek'),
  ],
  explanation: 'To manipulacja: przepis i data są prawdziwe, ale mowa w nim o limicie 10 tys. euro na jedną płatność w firmie. Zakupów, bankomatów i rozliczeń między ludźmi nie rusza.',
  tip: 'Gdy ktoś pisze „Unia zakazuje”, znajdź numer przepisu i przeczytaj sam artykuł. Zakaz i limit to nie to samo.',
  timeLimitSec: 360,
  virality: { shares: 11000, perMinute: 620 },
}
