import { FormEvent, useEffect, useState } from 'react';
import { apiRequest } from '../api';
import type {
  User,
  WordDetail,
  WordList,
  WordListCategory,
  WordListDetail,
  WordPage,
  WordSummary,
} from '../types';
import { WordDetailPanel } from './WordDetailPanel';

type LibraryPageProps = { user: User; onLogout: () => void };
type ViewMode = 'dictionary' | 'personal';

export function LibraryPage({ user, onLogout }: LibraryPageProps) {
  const [view, setView] = useState<ViewMode>('dictionary');
  const [words, setWords] = useState<WordSummary[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [dictionaryWord, setDictionaryWord] = useState<WordDetail | null>(null);
  const [wordLists, setWordLists] = useState<WordList[]>([]);
  const [categories, setCategories] = useState<WordListCategory[]>([]);
  const [activeListId, setActiveListId] = useState<number | null>(null);
  const [activeList, setActiveList] = useState<WordListDetail | null>(null);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [listLoading, setListLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [personalLoading, setPersonalLoading] = useState(false);
  const [listError, setListError] = useState('');
  const [detailError, setDetailError] = useState('');
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [targetListId, setTargetListId] = useState('');
  const [newListTitle, setNewListTitle] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [newCategoryTitle, setNewCategoryTitle] = useState('');
  const [savingWord, setSavingWord] = useState(false);
  const [actionError, setActionError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    async function loadWords() {
      setListLoading(true);
      setListError('');
      setSelectedId(null);
      setDictionaryWord(null);
      const params = new URLSearchParams({ page: String(page), limit: '20' });
      if (search) params.set('search', search);
      try {
        const result = await apiRequest<WordPage>(`/words?${params.toString()}`);
        if (!active) return;
        setWords(result.items);
        setTotal(result.meta.total);
        setTotalPages(Math.max(result.meta.totalPages, 1));
        if (result.items[0]) setSelectedId(result.items[0].id);
      } catch (reason) {
        if (!active) return;
        setListError(reason instanceof Error ? reason.message : 'So‘zlarni yuklab bo‘lmadi.');
        setWords([]);
      } finally {
        if (active) setListLoading(false);
      }
    }
    void loadWords();
    return () => { active = false; };
  }, [page, search]);

  useEffect(() => {
    let active = true;
    Promise.all([
      apiRequest<WordList[]>('/word-lists'),
      apiRequest<WordListCategory[]>('/word-list-categories'),
    ])
      .then(([lists, listCategories]) => {
        if (!active) return;
        setWordLists(lists);
        setCategories(listCategories);
        if (lists.length) setActiveListId((current) => current ?? lists[0].id);
      })
      .catch((reason: unknown) => {
        if (active) setActionError(reason instanceof Error ? reason.message : 'Shaxsiy ro‘yxatlarni yuklab bo‘lmadi.');
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (view !== 'dictionary' || selectedId === null) return;
    let active = true;
    setDetailLoading(true);
    setDetailError('');
    apiRequest<WordDetail>(`/words/${selectedId}`)
      .then((word) => { if (active) setDictionaryWord(word); })
      .catch((reason: unknown) => {
        if (active) setDetailError(reason instanceof Error ? reason.message : 'So‘z ma’lumotlarini yuklab bo‘lmadi.');
      })
      .finally(() => { if (active) setDetailLoading(false); });
    return () => { active = false; };
  }, [view, selectedId]);

  useEffect(() => {
    if (view !== 'personal' || activeListId === null) return;
    let active = true;
    setPersonalLoading(true);
    setListError('');
    apiRequest<WordListDetail>(`/word-lists/${activeListId}`)
      .then((list) => {
        if (!active) return;
        setActiveList(list);
        setSelectedId(list.items[0]?.wordId ?? null);
      })
      .catch((reason: unknown) => {
        if (active) setListError(reason instanceof Error ? reason.message : 'Saqlangan so‘zlarni yuklab bo‘lmadi.');
      })
      .finally(() => { if (active) setPersonalLoading(false); });
    return () => { active = false; };
  }, [view, activeListId]);

  const personalWords = activeList?.items.map((item) => item.word) ?? [];
  const shownWords = view === 'dictionary' ? words : personalWords;
  const selectedWord = view === 'dictionary'
    ? dictionaryWord
    : activeList?.items.find((item) => item.wordId === selectedId)?.word ?? null;
  const currentLoading = view === 'dictionary' ? listLoading : personalLoading;
  const currentList = wordLists.find((list) => list.id === activeListId);
  const displayName = [user.firstName, user.lastName].filter(Boolean).join(' ') || user.username;

  function searchWords(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
    setView('dictionary');
  }

  async function reloadPersonalData() {
    const [lists, listCategories] = await Promise.all([
      apiRequest<WordList[]>('/word-lists'),
      apiRequest<WordListCategory[]>('/word-list-categories'),
    ]);
    setWordLists(lists);
    setCategories(listCategories);
    if (activeListId && lists.some((list) => list.id === activeListId)) {
      await openPersonalList(activeListId);
    } else {
      setActiveListId(lists[0]?.id ?? null);
    }
  }

  async function openPersonalList(id: number) {
    setActiveListId(id);
    setView('personal');
    setPersonalLoading(true);
    setListError('');
    try {
      const list = await apiRequest<WordListDetail>(`/word-lists/${id}`);
      setActiveList(list);
      setSelectedId(list.items[0]?.wordId ?? null);
    } catch (reason) {
      setListError(reason instanceof Error ? reason.message : 'Saqlangan so‘zlarni yuklab bo‘lmadi.');
    } finally {
      setPersonalLoading(false);
    }
  }

  async function saveSelectedWord(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedWord) return;
    setSavingWord(true);
    setActionError('');
    try {
      let listId = Number(targetListId);
      if (!listId) {
        if (!newListTitle.trim()) {
          setActionError('Yangi ro‘yxat nomini kiriting yoki mavjud ro‘yxatni tanlang.');
          setSavingWord(false);
          return;
        }
        let selectedCategoryId = categoryId ? Number(categoryId) : undefined;
        if (newCategoryTitle.trim()) {
          const category = await apiRequest<WordListCategory>('/word-list-categories', {
            method: 'POST',
            body: JSON.stringify({ title: newCategoryTitle.trim() }),
          });
          selectedCategoryId = category.id;
        }
        const createdList = await apiRequest<WordList>('/word-lists', {
          method: 'POST',
          body: JSON.stringify({
            title: newListTitle.trim(),
            ...(selectedCategoryId && { categoryId: selectedCategoryId }),
          }),
        });
        listId = createdList.id;
      }
      await apiRequest(`/word-lists/${listId}/items`, {
        method: 'POST',
        body: JSON.stringify({ wordId: selectedWord.id }),
      });
      await reloadPersonalData();
      setSaveDialogOpen(false);
      setTargetListId('');
      setNewListTitle('');
      setNewCategoryTitle('');
      setCategoryId('');
      setNotice(`“${selectedWord.value}” ro‘yxatga qo‘shildi.`);
      window.setTimeout(() => setNotice(''), 3500);
    } catch (reason) {
      setActionError(reason instanceof Error ? reason.message : 'So‘zni ro‘yxatga qo‘shib bo‘lmadi.');
    } finally {
      setSavingWord(false);
    }
  }

  async function removeSelectedWord() {
    if (!selectedWord || !activeListId) return;
    try {
      await apiRequest(`/word-lists/${activeListId}/items/${selectedWord.id}`, { method: 'DELETE' });
      await openPersonalList(activeListId);
      await reloadPersonalData();
    } catch (reason) {
      setDetailError(reason instanceof Error ? reason.message : 'So‘zni ro‘yxatdan olib tashlab bo‘lmadi.');
    }
  }

  async function logout() {
    try {
      await apiRequest('/auth/signout', { method: 'POST' }, false);
    } finally {
      onLogout();
    }
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="Lug‘at bosh sahifasi"><span className="brand-mark">L</span><span>Lug‘at</span></a>
        <div className="side-label">ASOSIY</div>
        <button className={`side-link ${view === 'dictionary' ? 'active' : ''}`} onClick={() => setView('dictionary')}><span>▦</span> Lug‘at</button>
        <button className={`side-link ${view === 'personal' ? 'active' : ''}`} onClick={() => {
          setView('personal');
          if (activeListId) void openPersonalList(activeListId);
        }}><span>▤</span> Mening ro‘yxatlarim</button>
        {view === 'personal' && <div className="personal-list-nav">
          {wordLists.map((list) => <button key={list.id} className={`personal-list-link ${list.id === activeListId ? 'active' : ''}`} onClick={() => void openPersonalList(list.id)}>
            <span>{list.title}</span><small>{list._count?.items ?? (list.id === activeListId ? activeList?.items.length : 0) ?? 0}</small>
          </button>)}
          {!wordLists.length && <span className="sidebar-empty">Hozircha ro‘yxat yaratilmagan.</span>}
        </div>}
        <div className="sidebar-note"><span className="note-icon">✦</span><div><strong>So‘z boyligingiz</strong><small>Har kuni yangi so‘z o‘rganing</small></div></div>
        <div className="sidebar-bottom">Lug‘at loyihasi</div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="top-search"><span>⌕</span><span>So‘zlar ichidan qidiring…</span></div>
          <div className="top-actions"><span className="user-pill">{displayName}</span><button className="logout" onClick={() => void logout()}>Chiqish</button></div>
        </header>
        <main className="page">
          <div className="breadcrumbs">Lug‘at <span>›</span> {view === 'dictionary' ? 'So‘zlar' : 'Mening ro‘yxatlarim'}</div>
          <span className="eyebrow">{view === 'dictionary' ? 'LUG‘AT MARKAZI' : 'SHAXSIY SO‘ZLARINGIZ'}</span>
          <h1 className="page-title">{view === 'dictionary' ? 'So‘zlar katalogi' : currentList?.title || 'Mening ro‘yxatlarim'}</h1>
          <p className="subtitle">{view === 'dictionary' ? 'So‘zlarni qidiring, o‘rganing va shaxsiy ro‘yxatlaringizga saqlang.' : currentList?.description || 'Saqlangan so‘zlaringizni ko‘ring va o‘rganing.'}</p>
          <div className="toolbar">
            {view === 'dictionary' ? <form className="search" onSubmit={searchWords}>
              <span className="search-icon">⌕</span>
              <input type="search" placeholder="So‘z yoki ma’noni qidiring…" value={searchInput} onChange={(event) => setSearchInput(event.target.value)} />
              <button type="submit">Qidirish</button>
            </form> : <button className="secondary-button" onClick={() => setSaveDialogOpen(true)} disabled={!selectedWord}>Tanlangan so‘zni boshqa ro‘yxatga qo‘shish</button>}
            <span className="count">{view === 'dictionary' ? `${total.toLocaleString('uz-UZ')} ta so‘z` : `${activeList?.items.length ?? 0} ta saqlangan so‘z`}</span>
          </div>

          <div className="workspace">
            <section className="panel list-panel">
              <div className="panel-heading"><h2>{view === 'dictionary' ? 'Barcha so‘zlar' : currentList?.title || 'Saqlangan so‘zlar'}</h2><span className="eyebrow">{view === 'dictionary' ? `${page} / ${totalPages}` : `${personalWords.length} ta`}</span></div>
              <div className="list-items">
                {currentLoading && <div className="loading">{view === 'dictionary' ? 'So‘zlar yuklanmoqda…' : 'Ro‘yxat yuklanmoqda…'}</div>}
                {!currentLoading && listError && <div className="notice">{listError}</div>}
                {!currentLoading && !listError && !shownWords.length && <div className="empty">{view === 'dictionary' ? 'Bu qidiruv bo‘yicha so‘z topilmadi.' : 'Bu ro‘yxatda hozircha so‘z yo‘q.'}</div>}
                {!currentLoading && !listError && shownWords.map((word) => {
                  const preview = word.meanings?.[0]?.shortValue || word.meanings?.[0]?.value || 'Ma’nolarni ko‘rish';
                  return <button className={`word-row ${word.id === selectedId ? 'active' : ''}`} key={word.id} onClick={() => setSelectedId(word.id)}>
                    <span className="word-row-main"><strong className="word-name">{word.value}</strong><span className="word-preview">{preview}</span></span>
                    <span className="pos-tag">{word.partOfSpeech?.title || 'So‘z'}</span>
                  </button>;
                })}
              </div>
              {view === 'dictionary' && <div className="pagination">
                <button className="page-button" disabled={page <= 1 || listLoading} onClick={() => setPage((value) => value - 1)}>← Oldingi</button>
                <span>{page} / {totalPages}</span>
                <button className="page-button" disabled={page >= totalPages || listLoading} onClick={() => setPage((value) => value + 1)}>Keyingi →</button>
              </div>}
            </section>
            <div className="detail-wrap">
              {selectedWord && view === 'dictionary' && <button className="save-word-button" onClick={() => {
                setActionError('');
                setSaveDialogOpen(true);
              }}>＋ Ro‘yxatimga qo‘shish</button>}
              {selectedWord && view === 'personal' && <button className="remove-word-button" onClick={() => void removeSelectedWord()}>Ro‘yxatdan olib tashlash</button>}
              <WordDetailPanel
                word={selectedWord}
                loading={view === 'dictionary' ? detailLoading : personalLoading}
                error={detailError}
              />
            </div>
          </div>
        </main>
      </div>

      {saveDialogOpen && selectedWord && <div className="modal-backdrop" onClick={(event) => {
        if (event.target === event.currentTarget) setSaveDialogOpen(false);
      }}>
        <form className="save-dialog" onSubmit={(event) => void saveSelectedWord(event)}>
          <button className="modal-close" type="button" aria-label="Yopish" onClick={() => setSaveDialogOpen(false)}>×</button>
          <span className="eyebrow">SHAXSIY LUG‘AT</span>
          <h2>“{selectedWord.value}” so‘zini saqlash</h2>
          <p>So‘zni mavjud ro‘yxatga qo‘shing yoki yangi ro‘yxat yarating.</p>
          {wordLists.length > 0 && <label className="field">
            <span>Mavjud ro‘yxat</span>
            <select value={targetListId} onChange={(event) => setTargetListId(event.target.value)}>
              <option value="">Yangi ro‘yxat yarataman</option>
              {wordLists.map((list) => <option key={list.id} value={list.id}>{list.title}</option>)}
            </select>
          </label>}
          {!targetListId && <>
            <label className="field"><span>Yangi ro‘yxat nomi</span><input value={newListTitle} onChange={(event) => setNewListTitle(event.target.value)} maxLength={96} placeholder="Masalan, Yangi so‘zlar" required={!wordLists.length} /></label>
            <label className="field"><span>Ro‘yxat turi</span>
              <select value={categoryId} onChange={(event) => setCategoryId(event.target.value)}>
                <option value="">Tur tanlanmagan</option>
                {categories.map((category) => <option key={category.id} value={category.id}>{category.title}</option>)}
              </select>
            </label>
            <label className="field"><span>Yangi tur qo‘shish, ixtiyoriy</span><input value={newCategoryTitle} onChange={(event) => setNewCategoryTitle(event.target.value)} maxLength={64} placeholder="Masalan, Imtihon uchun" /></label>
          </>}
          {actionError && <div className="notice" role="alert">{actionError}</div>}
          <button className="primary" type="submit" disabled={savingWord}>{savingWord ? 'Saqlanmoqda…' : 'Ro‘yxatga qo‘shish'}</button>
        </form>
      </div>}
      {notice && <div className="toast" role="status">{notice}</div>}
    </div>
  );
}
