import type { WordDetail } from '../types';

type WordDetailPanelProps = {
  word: WordDetail | null;
  loading: boolean;
  error: string;
};

export function WordDetailPanel({ word, loading, error }: WordDetailPanelProps) {
  if (loading) {
    return <section className="panel detail-panel"><div className="loading">So‘z ma’lumotlari yuklanmoqda…</div></section>;
  }
  if (error) {
    return <section className="panel detail-panel"><div className="notice">{error}</div></section>;
  }
  if (!word) {
    return <section className="panel detail-panel"><div className="empty">Batafsil ma’lumotni ko‘rish uchun so‘zni tanlang.</div></section>;
  }

  return (
    <section className="panel detail-panel">
      <div className="detail-top">
        <div>
          <span className="eyebrow">SO‘Z TAFSILOTI</span>
          <h2 className="detail-word">{word.value}</h2>
          <div className="detail-meta">
            <span className="meta-chip">{word.partOfSpeech?.title || 'So‘z turkumi ko‘rsatilmagan'}</span>
            {word.partOfSpeech?.language && <span>{word.partOfSpeech.language.title} · {word.partOfSpeech.language.shortCode}</span>}
            {word.dictionary && <span>{word.dictionary.title} · {word.dictionary.sourceLanguage.shortCode} → {word.dictionary.targetLanguage.shortCode}</span>}
          </div>
          {word.partOfSpeech?.description && <p className="notes">{word.partOfSpeech.description}</p>}
          {word.dictionary?.description && <p className="notes">{word.dictionary.description}</p>}
        </div>
        {word.normalizedValue && <span className="pos-tag">{word.normalizedValue}</span>}
      </div>

      <section className="section">
        <h3 className="section-title"><span className="section-number">01</span> Talaffuzlar</h3>
        {word.pronunciations?.length ? (
          <div className="pronunciation-list">
            {word.pronunciations.map((pronunciation) => (
              <div className="pronunciation" key={pronunciation.id}>
                {pronunciation.audio && <button className="play-button" type="button" aria-label="Talaffuzni tinglash" onClick={() => void new Audio(pronunciation.audio!).play()}>▶</button>}
                <span><strong>{pronunciation.value}</strong><small>{pronunciation.category?.title || 'Talaffuz'}</small></span>
              </div>
            ))}
          </div>
        ) : <p className="muted">Talaffuz kiritilmagan.</p>}
      </section>

      <section className="section">
        <h3 className="section-title"><span className="section-number">02</span> Ma’nolari, misollar va xususiyatlar</h3>
        {word.meanings?.length ? word.meanings.map((meaning, index) => (
          <article className="meaning-card" key={meaning.id}>
            <div className="meaning-heading"><span className="meaning-index">{index + 1}</span><p className="meaning-value">{meaning.value}</p>{meaning.cefrLevel && <span className="cefr">{meaning.cefrLevel}</span>}</div>
            {meaning.shortValue && <div className="meaning-short">{meaning.shortValue}</div>}
            {meaning.notes && <p className="notes">{meaning.notes}</p>}
            {!!meaning.examples?.length && <div className="examples"><h4>Misollar</h4>{meaning.examples.map((example) => <div className="example" key={example.id}><span>{example.value}</span><em>{example.usage}</em></div>)}</div>}
            {!!meaning.properties?.length && <div className="properties">{meaning.properties.map(({ property }) => <span className="property" key={property.id}>{property.category?.title}: {property.value}{property.description && <small>{property.description}</small>}</span>)}</div>}
          </article>
        )) : <div className="empty">Ma’nolar kiritilmagan.</div>}
      </section>
    </section>
  );
}
