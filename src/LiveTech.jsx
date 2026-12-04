import {
  Activity,
  AlertCircle,
  ArrowDownRight,
  ArrowLeftRight,
  ArrowUpRight,
  Code2,
  Cloud,
  CloudDrizzle,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Clock3,
  Droplets,
  ExternalLink,
  GitFork,
  Github,
  LoaderCircle,
  MapPin,
  RefreshCw,
  Search,
  Sun,
  Star,
  Thermometer,
  TrendingDown,
  TrendingUp,
  Users,
  Wind,
} from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";
import "./live-tech.css";

const githubUsername = "SergioBadaro";

const weatherCodes = {
  0: ["Céu limpo", Sun],
  1: ["Predominantemente limpo", CloudSun],
  2: ["Parcialmente nublado", CloudSun],
  3: ["Nublado", Cloud],
  45: ["Neblina", Cloud],
  48: ["Neblina com gelo", Cloud],
  51: ["Garoa leve", CloudDrizzle],
  53: ["Garoa moderada", CloudDrizzle],
  55: ["Garoa intensa", CloudDrizzle],
  56: ["Garoa congelante leve", CloudDrizzle],
  57: ["Garoa congelante intensa", CloudDrizzle],
  61: ["Chuva leve", CloudRain],
  63: ["Chuva moderada", CloudRain],
  65: ["Chuva intensa", CloudRain],
  66: ["Chuva congelante leve", CloudRain],
  67: ["Chuva congelante intensa", CloudRain],
  71: ["Neve leve", CloudSnow],
  73: ["Neve moderada", CloudSnow],
  75: ["Neve intensa", CloudSnow],
  77: ["Grãos de neve", CloudSnow],
  80: ["Pancadas leves", CloudRain],
  81: ["Pancadas moderadas", CloudRain],
  82: ["Pancadas intensas", CloudRain],
  85: ["Pancadas de neve leves", CloudSnow],
  86: ["Pancadas de neve intensas", CloudSnow],
  95: ["Trovoada", CloudLightning],
  96: ["Trovoada com granizo leve", CloudLightning],
  99: ["Trovoada com granizo intenso", CloudLightning],
};

function usePolledData(load, interval) {
  const [state, setState] = useState({
    data: null,
    error: "",
    loading: true,
    updatedAt: null,
  });
  const [reloadId, setReloadId] = useState(0);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const update = async () => {
      setState((previous) => ({
        ...previous,
        error: "",
        loading: previous.data === null,
      }));
      try {
        const data = await load(controller.signal);
        if (active) {
          setState({
            data,
            error: "",
            loading: false,
            updatedAt: new Date(),
          });
        }
      } catch (error) {
        if (active && error.name !== "AbortError") {
          setState((previous) => ({
            ...previous,
            error: error.message || "Não foi possível atualizar os dados.",
            loading: false,
          }));
        }
      }
    };

    update();
    const timer = window.setInterval(update, interval);
    return () => {
      active = false;
      controller.abort();
      window.clearInterval(timer);
    };
  }, [load, interval, reloadId]);

  return { ...state, refresh: () => setReloadId((id) => id + 1) };
}

function formatTime(date) {
  return date
    ? date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
    : "Aguardando";
}

function formatDate(value) {
  return new Date(value).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatCurrency(value, currency = "BRL") {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "BRL" ? 2 : 4,
  }).format(value);
}

function formatExchangeRate(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  }).format(value);
}

function CardStatus({ loading, error, updatedAt, intervalLabel }) {
  return (
    <div className="live-card-status" aria-live="polite">
      {error ? (
        <span className="live-status-error">
          <AlertCircle size={13} /> Indisponível
        </span>
      ) : (
        <span className="live-status-ok">
          <span className={`live-status-dot${loading ? " is-loading" : ""}`} />
          {loading ? "Conectando" : "Conectado"}
        </span>
      )}
      <span className="live-updated">
        <Clock3 size={12} />
        {updatedAt ? `Atualizado ${formatTime(updatedAt)}` : intervalLabel}
      </span>
    </div>
  );
}

function CardMessage({ loading, error }) {
  if (loading) {
    return (
      <div className="live-message">
        <LoaderCircle className="live-spinner" size={18} />
        <span>Buscando dados atualizados...</span>
      </div>
    );
  }
  if (error) {
    return (
      <div className="live-message live-message-error" role="status">
        <AlertCircle size={17} />
        <span>{error}</span>
      </div>
    );
  }
  return null;
}

function GitHubCard() {
  const loadGitHub = useCallback(async (signal) => {
    const headers = { Accept: "application/vnd.github+json" };
    const [profileResponse, repositoriesResponse] = await Promise.all([
      fetch(`https://api.github.com/users/${githubUsername}`, { headers, signal }),
      fetch(`https://api.github.com/users/${githubUsername}/repos?type=owner&sort=updated&per_page=3`, { headers, signal }),
    ]);

    for (const response of [profileResponse, repositoriesResponse]) {
      if (!response.ok) {
        if (response.status === 403 || response.status === 429) {
          throw new Error("Limite público da API do GitHub atingido. Tente novamente mais tarde.");
        }
        throw new Error("Não foi possível carregar a atividade pública do GitHub.");
      }
    }

    const [profile, repositories] = await Promise.all([
      profileResponse.json(),
      repositoriesResponse.json(),
    ]);
    if (!Array.isArray(repositories)) {
      throw new Error("A API do GitHub retornou uma lista de projetos inválida.");
    }
    return { profile, repositories };
  }, []);
  const github = usePolledData(loadGitHub, 15 * 60 * 1000);

  return (
    <article className="live-card github-card">
      <div className="live-card-heading">
        <span className="live-card-icon"><Github size={20} /></span>
        <div><span className="live-card-kicker">GITHUB PUBLIC API</span><h3>Atividade no GitHub</h3></div>
        <a
          className="github-profile-link"
          href={`https://github.com/${githubUsername}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Abrir perfil do GitHub em uma nova aba"
        >
          <ExternalLink size={15} />
        </a>
      </div>
      {github.data && !github.error ? (
        <>
          <div className="github-stats">
            <div className="github-stat">
              <b>{github.data.profile.public_repos}</b>
              <span>repositórios públicos</span>
            </div>
            <div className="github-stat">
              <b>{github.data.profile.followers}</b>
              <span>seguidores</span>
            </div>
          </div>
          <div className="github-repos-heading">
            <span>Projetos atualizados recentemente</span>
            <span>{github.data.repositories.length} itens</span>
          </div>
          {github.data.repositories.length ? (
            <div className="github-repo-list">
              {github.data.repositories.map((repository) => (
                <article className="github-repo" key={repository.id}>
                  <a
                    className="github-repo-link"
                    href={repository.html_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="github-repo-title">{repository.name}<ExternalLink size={12} /></span>
                    <span className="github-repo-description">
                      {repository.description || "Repositório público sem descrição."}
                    </span>
                  </a>
                  <div className="github-repo-meta">
                    {repository.language && (
                      <span><Code2 size={12} />{repository.language}</span>
                    )}
                    <span><Star size={12} />{repository.stargazers_count}</span>
                    <span><GitFork size={12} />{repository.forks_count}</span>
                    <time dateTime={repository.updated_at}>{formatDate(repository.updated_at)}</time>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="github-empty">Nenhum repositório público recente foi encontrado.</p>
          )}
        </>
      ) : (
        <CardMessage loading={github.loading} error={github.error} />
      )}
      <CardStatus {...github} intervalLabel="Atualiza a cada 15 min" />
    </article>
  );
}

function WeatherCard() {
  const [cityInput, setCityInput] = useState("");
  const [city, setCity] = useState({
    name: "São José do Rio Preto",
    admin1: "São Paulo",
    country: "Brasil",
    latitude: -20.8197,
    longitude: -49.3794,
  });
  const [searchError, setSearchError] = useState("");
  const [searching, setSearching] = useState(false);

  const loadWeather = useCallback(async (signal) => {
    const params = new URLSearchParams({
      latitude: city.latitude,
      longitude: city.longitude,
      current: "temperature_2m,apparent_temperature,weather_code,wind_speed_10m",
      hourly: "precipitation_probability",
      forecast_days: "1",
      timezone: "auto",
    });
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { signal });
    if (!response.ok) throw new Error("O serviço de clima está temporariamente indisponível.");
    const data = await response.json();
    return {
      cityKey: `${city.latitude},${city.longitude}`,
      current: data.current,
      rainProbability: data.hourly?.precipitation_probability?.[
        data.hourly.time.findIndex((time) => time.slice(0, 13) === data.current.time.slice(0, 13))
      ] ?? null,
    };
  }, [city.latitude, city.longitude]);
  const weather = usePolledData(loadWeather, 10 * 60 * 1000);
  const weatherMatchesCity = weather.data?.cityKey === `${city.latitude},${city.longitude}`;
  const [condition, WeatherIcon] = weatherMatchesCity
    ? weatherCodes[weather.data.current.weather_code] || ["Condição atual", Cloud]
    : ["", Cloud];

  const searchCity = async (event) => {
    event.preventDefault();
    const query = cityInput.trim();
    if (!query) return;
    setSearching(true);
    setSearchError("");
    try {
      const params = new URLSearchParams({ name: query, count: "1", language: "pt", format: "json" });
      const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`);
      if (!response.ok) throw new Error("Não foi possível pesquisar cidades agora.");
      const result = await response.json();
      const place = result.results?.[0];
      if (!place) throw new Error("Cidade não encontrada. Confira o nome e tente novamente.");
      setCity({
        name: place.name,
        admin1: place.admin1,
        country: place.country,
        latitude: place.latitude,
        longitude: place.longitude,
      });
      setCityInput("");
    } catch (error) {
      setSearchError(error.message || "Falha ao pesquisar cidade.");
    } finally {
      setSearching(false);
    }
  };

  return (
    <article className="live-card weather-card">
      <div className="live-card-heading">
        <span className="live-card-icon"><CloudSun size={20} /></span>
        <div><span className="live-card-kicker">OPEN-METEO</span><h3>Clima agora</h3></div>
        <button className="live-refresh" onClick={weather.refresh} aria-label="Atualizar clima"><RefreshCw size={15} /></button>
      </div>
      <form className="weather-search" onSubmit={searchCity}>
        <Search size={16} aria-hidden="true" />
        <input
          aria-label="Pesquisar cidade"
          value={cityInput}
          onChange={(event) => setCityInput(event.target.value)}
          placeholder="Pesquisar outra cidade..."
        />
        <button type="submit" disabled={searching || !cityInput.trim()} aria-label="Buscar cidade">
          {searching ? <LoaderCircle className="live-spinner" size={16} /> : "Buscar"}
        </button>
      </form>
      <div className="weather-location"><MapPin size={14} /> {city.name}{city.admin1 ? `, ${city.admin1}` : ""}{city.country ? `, ${city.country}` : ""}</div>
      {searchError && <p className="weather-search-error" role="alert">{searchError}</p>}
      {weatherMatchesCity && !weather.error ? (
        <>
          <div className="weather-current">
            <WeatherIcon className="weather-condition-icon" size={42} />
            <strong>{Math.round(weather.data.current.temperature_2m)}°C</strong>
            <span>{condition}</span>
          </div>
          <div className="weather-details">
            <span><Thermometer size={15} /> Sensação <b>{Math.round(weather.data.current.apparent_temperature)}°C</b></span>
            <span><Wind size={15} /> Vento <b>{weather.data.current.wind_speed_10m} km/h</b></span>
            <span><Droplets size={15} /> Chuva <b>{weather.data.rainProbability === null ? "—" : `${weather.data.rainProbability}%`}</b></span>
          </div>
        </>
      ) : (
        <CardMessage
          loading={weather.loading || (!weatherMatchesCity && !weather.error)}
          error={weather.error}
        />
      )}
      <CardStatus
        {...weather}
        updatedAt={weatherMatchesCity ? weather.updatedAt : null}
        intervalLabel="Atualiza a cada 10 min"
      />
    </article>
  );
}

function Sparkline({ values, positive }) {
  if (!values?.length) return <div className="sparkline-empty">Gráfico indisponível</div>;
  const sampled = values.filter((_, index) => index % Math.max(1, Math.floor(values.length / 36)) === 0);
  const min = Math.min(...sampled);
  const max = Math.max(...sampled);
  const range = max - min || 1;
  const points = sampled.map((value, index) => {
    const x = (index / Math.max(1, sampled.length - 1)) * 100;
    const y = 30 - ((value - min) / range) * 26;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg className={`sparkline${positive ? " sparkline-up" : " sparkline-down"}`} viewBox="0 0 100 34" preserveAspectRatio="none" role="img" aria-label="Gráfico de cotação dos últimos sete dias">
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function CryptoCard() {
  const loadCrypto = useCallback(async (signal) => {
    const params = new URLSearchParams({
      ids: "bitcoin,ethereum,solana",
      vs_currency: "brl",
      include_24hr_change: "true",
      include_7d: "true",
      price_change_percentage: "24h",
      sparkline: "true",
    });
    const response = await fetch(`https://api.coingecko.com/api/v3/coins/markets?${params}`, { signal });
    if (!response.ok) throw new Error(response.status === 429
      ? "Limite temporário da API atingido. Aguarde a próxima atualização."
      : "Cotações indisponíveis no momento.");
    return response.json();
  }, []);
  const crypto = usePolledData(loadCrypto, 2 * 60 * 1000);
  const coins = [
    { id: "bitcoin", name: "Bitcoin", symbol: "BTC" },
    { id: "ethereum", name: "Ethereum", symbol: "ETH" },
    { id: "solana", name: "Solana", symbol: "SOL" },
  ];

  return (
    <article className="live-card crypto-card">
      <div className="live-card-heading">
        <span className="live-card-icon"><Activity size={20} /></span>
        <div><span className="live-card-kicker">COINGECKO</span><h3>Criptoativos</h3></div>
      </div>
      {crypto.data && !crypto.error ? (
        <div className="crypto-list">
          {coins.map((coin) => {
            const item = crypto.data.find((entry) => entry.id === coin.id);
            if (!item) return null;
            const change = item.price_change_percentage_24h;
            const positive = (change ?? 0) >= 0;
            const ChangeIcon = positive ? TrendingUp : TrendingDown;
            return (
              <div className="crypto-row" key={coin.id}>
                <div className="crypto-identity">
                  <span className={`crypto-symbol crypto-${coin.symbol.toLowerCase()}`}>{coin.symbol.slice(0, 1)}</span>
                  <span><b>{coin.name}</b><small>{coin.symbol}</small></span>
                </div>
                <Sparkline values={item.sparkline_in_7d?.price} positive={positive} />
                <div className="crypto-quote">
                  <b>{formatCurrency(item.current_price)}</b>
                  <span className={positive ? "market-up" : "market-down"}>
                    <ChangeIcon size={13} /> {change == null ? "—" : `${Math.abs(change).toFixed(2)}%`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <CardMessage loading={crypto.loading} error={crypto.error} />
      )}
      <p className="live-card-description">Variação em 24h · gráfico dos últimos 7 dias</p>
      <CardStatus {...crypto} intervalLabel="Atualiza a cada 2 min" />
    </article>
  );
}

function ExchangeCard() {
  const loadExchange = useCallback(async (signal) => {
    const [response, historyResponse] = await Promise.all([
      fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL", { signal }),
      fetch("https://economia.awesomeapi.com.br/json/daily/USD-BRL/2", { signal }).catch(() => null),
    ]);
    if (!response.ok) throw new Error("Cotação do dólar indisponível no momento.");
    const data = await response.json();
    const quote = data.USDBRL;
    if (!quote || !Number.isFinite(Number(quote.bid))) throw new Error("A API retornou uma cotação inválida.");
    let change = null;
    if (historyResponse?.ok) {
      const history = await historyResponse.json().catch(() => null);
      const previousBid = Number(history?.[1]?.bid);
      if (Number.isFinite(previousBid) && previousBid !== 0) {
        change = ((Number(quote.bid) - previousBid) / previousBid) * 100;
      }
    }
    return { ...quote, change };
  }, []);
  const exchange = usePolledData(loadExchange, 5 * 60 * 1000);
  const [amount, setAmount] = useState("1");
  const [direction, setDirection] = useState("USD-BRL");
  const quote = exchange.data ? Number(exchange.data.bid) : null;
  const numericAmount = Number(amount.replace(",", "."));
  const converted = quote !== null && Number.isFinite(numericAmount)
    ? direction === "USD-BRL" ? numericAmount * quote : numericAmount / quote
    : null;
  const change = exchange.data?.change;
  const hasChange = Number.isFinite(change);
  const PositiveIcon = change >= 0 ? ArrowUpRight : ArrowDownRight;
  const displayTime = exchange.data?.create_date
    ? new Date(exchange.data.create_date.replace(" ", "T")).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })
    : null;

  return (
    <article className="live-card exchange-card">
      <div className="live-card-heading">
        <span className="live-card-icon"><ArrowLeftRight size={20} /></span>
        <div><span className="live-card-kicker">AWESOMEAPI</span><h3>Dólar / Real</h3></div>
        <button className="live-refresh" onClick={exchange.refresh} aria-label="Atualizar cotação do dólar"><RefreshCw size={15} /></button>
      </div>
      {exchange.data && !exchange.error ? (
        <>
          <div className="exchange-quote">
            <div><span>1 USD equivale a</span><strong>{formatExchangeRate(quote)}</strong></div>
            <span className={!hasChange ? "" : change >= 0 ? "market-up" : "market-down"}>
                {hasChange && <PositiveIcon size={15} />}
                {hasChange ? `${Math.abs(change).toFixed(2)}%` : "—"}
                <small>vs. cotação anterior</small>
            </span>
          </div>
          <div className="converter">
            <label htmlFor="currency-amount">Conversor</label>
            <div className="converter-fields">
              <input
                id="currency-amount"
                type="number"
                min="0"
                step="any"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                aria-label={`Valor em ${direction === "USD-BRL" ? "dólares" : "reais"}`}
              />
              <span>{direction === "USD-BRL" ? "USD" : "BRL"}</span>
              <button onClick={() => setDirection(direction === "USD-BRL" ? "BRL-USD" : "USD-BRL")} aria-label="Inverter conversão">
                <ArrowLeftRight size={15} />
              </button>
              <span>{direction === "USD-BRL" ? "BRL" : "USD"}</span>
            </div>
            <output>{converted === null ? "Informe um valor válido" : formatCurrency(converted, direction === "USD-BRL" ? "BRL" : "USD")}</output>
          </div>
          <p className="exchange-time">Referência: {displayTime || "horário indisponível"}</p>
        </>
      ) : (
        <CardMessage loading={exchange.loading} error={exchange.error} />
      )}
      <CardStatus {...exchange} intervalLabel="Atualiza a cada 5 min" />
    </article>
  );
}

export default function LiveTech() {
  return (
    <section className="section-wrap section-block live-tech-section" id="live-tech">
      <div className="section-heading">
        <span className="section-tag">DADOS AO VIVO / LIVE TECH</span>
        <h2>LIVE TECH — <span className="gradient-text">Dados em tempo real</span></h2>
        <p>Explore informações atualizadas em tempo real através de integrações com APIs externas.</p>
      </div>
      <div className="live-dashboard">
        <GitHubCard />
        <WeatherCard />
        <CryptoCard />
        <ExchangeCard />
      </div>
      <p className="live-disclaimer">Dados fornecidos por serviços externos e sujeitos à disponibilidade e aos intervalos de atualização de cada API.</p>
    </section>
  );
}
