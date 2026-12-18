import type { Case } from '../../game/types'

export const powodzKamieniec: Case = {
  id: 'powodz-kamieniec',
  title: 'Powódź w Kamieńcu Nadrzecznym',
  brief:
    'Ten post z nocy ma już kilkanaście tysięcy udostępnień, a ludzie dzwonią do nas z pytaniem, czy mają ewakuować rodziny. Sprawdź, czy to zdjęcie naprawdę jest z wczoraj.',
  claim: 'Sprawdź, czy Kamieniec Nadrzeczny był tej nocy zalany.',
  material: {
    kind: 'post',
    platform: 'Facebook',
    author: 'Grzegorz Wolny',
    posted: '9 godz.',
    url: 'www.facebook.com/grzegorz.wolny.kamieniec/posts/10161204',
    authorUrl: 'www.facebook.com/grzegorz.wolny.kamieniec',
    text: 'UWAGA!!! Kamieniec Nadrzeczny pod wodą, rzeka wylała w nocy, a służby milczą!!! Udostępniaj, zanim usuną! 🌊',
    image: {
      file: 'zalane_centrum.jpg',
      art: 'flood',
      alt: 'Zalana ulica w centrum miasta, woda sięga drzwi sklepów',
      meta: {
        width: 4032,
        height: 3024,
        bytes: 2_513_408,
        taken: '14.04.2019 18:30',
        make: 'samsung',
        model: 'SM-G960F',
        fNumber: 'f/1.5',
        exposure: '1/120 s',
        iso: 200,
        focal: '4 mm',
        flash: 'Bez lampy błyskowej',
      },
      anchors: { taken: 'powodz-exif' },
    },
    reactions: 8400,
    comments: 1260,
  },
  difficulty: 1,
  tags: ['zdjecie', 'kontekst'],
  correctVerdict: 'manipulacja',
  evidence: [
    { id: 'powodz-lens', tool: 'google-lens', label: 'To samo zdjęcie w artykule lokalnego portalu z 15.04.2019', grade: 'trafny', reason: 'Zdjęcie było w sieci już w 2019 roku, więc nie pokazuje ostatniej nocy.' },
    { id: 'powodz-exif', tool: 'file-properties', label: 'Data wykonania zdjęcia: 14.04.2019, 18:30', grade: 'trafny', reason: 'Data w pliku pokazuje, że zdjęcie zrobiono w 2019 roku.' },
    { id: 'powodz-news', tool: 'google-search', label: 'Brak informacji o powodzi w mediach i komunikatach służb z ostatniej doby', grade: 'trafny', reason: 'Urząd pisze, że rzeka jest w normie i nie ma podtopień.' },
    { id: 'powodz-forum', tool: 'google-search', label: 'Wpis na forum: „u nas też leje, pewnie prawda”', grade: 'bledny', reason: 'Wpis na forum to domysł, a nie źródło.' },
  ],
  explanation:
    'Zdjęcie jest prawdziwe, ale pochodzi z powodzi z kwietnia 2019 roku. Ktoś wrzucił je jako relację z ostatniej nocy. To klasyczna manipulacja: prawdziwy materiał w fałszywym kontekście.',
  tip: 'Zanim uwierzysz zdjęciu „z wczoraj”, sprawdź wyszukiwaniem obrazem, kiedy pierwszy raz pojawiło się w sieci.',
  timeLimitSec: 360,
  virality: { shares: 12400, perMinute: 900 },
}
