import { useEffect, useMemo, useState } from 'react';
import './index.css';

type Page = 'home' | 'catalog' | 'admin';
type Status = 'online' | 'warning' | 'offline';

interface Dashboard {
  id: number;
  name: string;
  category: string;
  url: string;
  favorite: boolean;
}

const defaultDashboards: Dashboard[] = [
  {
    id: 1,
    name: 'Production Power BI',
    category: 'Power BI',
    url: 'https://app.powerbi.com',
    favorite: true,
  },
  {
    id: 2,
    name: 'Finance Power BI',
    category: 'Power BI',
    url: 'https://app.powerbi.com',
    favorite: false,
  },
  {
    id: 3,
    name: 'Infrastructure Grafana',
    category: 'Grafana',
    url: 'https://play.grafana.org',
    favorite: true,
  },
  {
    id: 4,
    name: 'Kibana Logs',
    category: 'Kibana',
    url: 'https://www.elastic.co/kibana',
    favorite: false,
  },
];

export default function App() {
  const [page, setPage] = useState<Page>('home');

  const [dashboards, setDashboards] = useState<Dashboard[]>(defaultDashboards);

  const [selected, setSelected] = useState<Dashboard>(defaultDashboards[0]);

  const [search, setSearch] = useState('');

  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [newUrl, setNewUrl] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('dexo-hub');

    if (saved) {
      const parsed = JSON.parse(saved);
      setDashboards(parsed);

      if (parsed.length) {
        setSelected(parsed[0]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('dexo-hub', JSON.stringify(dashboards));
  }, [dashboards]);

  const filteredDashboards = useMemo(() => {
    return dashboards.filter((d) =>
      d.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [dashboards, search]);

  const favoritesCount = dashboards.filter((d) => d.favorite).length;

  const categoriesCount = new Set(dashboards.map((d) => d.category)).size;

  const platforms: {
    name: string;
    status: Status;
  }[] = [
    {
      name: 'Power BI',
      status: 'online',
    },
    {
      name: 'Grafana',
      status: 'online',
    },
    {
      name: 'Kibana',
      status: 'warning',
    },
    {
      name: 'Azure Monitor',
      status: 'offline',
    },
  ];

  const addDashboard = () => {
    if (!newName || !newUrl) return;

    const newDashboard: Dashboard = {
      id: Date.now(),
      name: newName,
      category: newCategory || 'Autre',
      url: newUrl,
      favorite: false,
    };

    setDashboards([...dashboards, newDashboard]);

    setNewName('');
    setNewCategory('');
    setNewUrl('');
  };

  const deleteDashboard = (id: number) => {
    const updated = dashboards.filter((d) => d.id !== id);

    setDashboards(updated);

    if (selected.id === id && updated.length) {
      setSelected(updated[0]);
    }
  };

  const toggleFavorite = (id: number) => {
    setDashboards(
      dashboards.map((d) =>
        d.id === id
          ? {
              ...d,
              favorite: !d.favorite,
            }
          : d
      )
    );
  };

  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="app">
      <aside className="sidebar">
        <h2> Hub de Supervision Unifié DEXO</h2>

        <button className="menu-btn" onClick={() => setPage('home')}>
          🏠 Supervision
        </button>

        <button className="menu-btn" onClick={() => setPage('catalog')}>
          📊 Catalogue
        </button>

        <button className="menu-btn" onClick={() => setPage('admin')}>
          ⚙️ Administration
        </button>

        <hr />

        <h4>État des plateformes</h4>

        {platforms.map((platform) => (
          <div key={platform.name} className={`status ${platform.status}`}>
            {platform.status === 'online' && `🟢 ${platform.name}`}

            {platform.status === 'warning' && `🟡 ${platform.name}`}

            {platform.status === 'offline' && `🔴 ${platform.name}`}
          </div>
        ))}
      </aside>

      <main className="content">
        <div className="header">
          <div>
            <h2>Hub de Supervision Unifié DEXO</h2>

            <p className="header-subtitle">
              Portail centralisé des dashboards et applications métiers
            </p>
          </div>

          <div className="header-right">
            <div className="user-card">
              <div className="avatar">JC</div>

              <div>
                <div className="user-name">Jeremy Camossi</div>

                <div className="user-role">Administrateur DEXO</div>
              </div>
            </div>

            <div className="date-card">📅 {today}</div>
          </div>
        </div>

        <div className="executive-banner">
          Centralisation des dashboards Power BI, Grafana, Kibana, Azure Monitor
          et applications métiers dans une plateforme unique de supervision.
        </div>

        {page === 'home' && (
          <>
            <h1>Centre de Supervision</h1>

            <div className="kpi-grid">
              <div className="kpi-card">
                <h4>Dashboards</h4>
                <h2>{dashboards.length}</h2>
              </div>

              <div className="kpi-card">
                <h4>Sources</h4>
                <h2>{categoriesCount}</h2>
              </div>

              <div className="kpi-card">
                <h4>Favoris</h4>
                <h2>{favoritesCount}</h2>
              </div>

              <div className="kpi-card">
                <h4>Disponibilité</h4>
                <h2>98%</h2>
              </div>
            </div>

            <div className="card">
              <h3>Vision du projet</h3>

              <p>
                Le Hub de Supervision Unifié DEXO permet d'accéder à l'ensemble
                des dashboards opérationnels depuis une interface unique afin de
                simplifier le pilotage, accélérer la prise de décision et
                améliorer l'expérience utilisateur.
              </p>
            </div>
          </>
        )}

        {page === 'catalog' && (
          <>
            <h1>Catalogue</h1>

            <input
              type="text"
              placeholder="Recherche..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="catalog-container">
              <div className="dashboard-list">
                {filteredDashboards.map((dashboard) => (
                  <div key={dashboard.id} className="card">
                    <h4>{dashboard.name}</h4>

                    <small>{dashboard.category}</small>

                    <div>
                      <button
                        className="action-btn"
                        onClick={() => setSelected(dashboard)}
                      >
                        Ouvrir
                      </button>

                      <button
                        className="action-btn"
                        onClick={() => toggleFavorite(dashboard.id)}
                      >
                        {dashboard.favorite ? '⭐' : '☆'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="viewer">
                <div className="viewer-header">{selected.name}</div>

                <div className="viewer-content">
                  <p>
                    URL :
                    <br />
                    {selected.url}
                  </p>

                  <br />

                  <button
                    className="action-btn"
                    onClick={() => window.open(selected.url, '_blank')}
                  >
                    Ouvrir dans un nouvel onglet
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {page === 'admin' && (
          <>
            <h1>Administration</h1>

            <div className="card">
              <h3>Ajouter un dashboard</h3>

              <input
                placeholder="Nom"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />

              <input
                placeholder="Catégorie"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
              />

              <input
                placeholder="URL"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
              />

              <button className="action-btn" onClick={addDashboard}>
                Ajouter
              </button>
            </div>

            <div className="admin-list">
              {dashboards.map((dashboard) => (
                <div key={dashboard.id} className="admin-item">
                  <span>{dashboard.name}</span>

                  <button
                    className="action-btn btn-danger"
                    onClick={() => deleteDashboard(dashboard.id)}
                  >
                    Supprimer
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
