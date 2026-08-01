import { useState, useRef, useEffect } from 'react'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Area, AreaChart, PieChart, Pie, Cell, Legend
} from 'recharts'

// ─── Design tokens ───────────────────────────────────────────────────────────
const C = {
  navy: '#0B1F33', slate: '#152A3F', action: '#2563EB', teal: '#0FA6A6',
  green: '#16A36A', amber: '#F2A93B', red: '#D64550',
  bg: '#F6F8FB', card: '#FFFFFF', text: '#132238', secondary: '#607086',
  muted: '#8B98A9', border: '#E3E8EF',
  tealSoft: '#E9F8F6', blueSoft: '#EDF4FF', amberSoft: '#FFF6E7',
  redSoft: '#FDEEEF', greenSoft: '#EDFAF4',
}

// ─── Icon set (inline SVG — Material Symbols Rounded style) ──────────────────
const Icon = ({ name, size = 20, color = 'currentColor' }: { name: string; size?: number; color?: string }) => {
  const icons: Record<string, JSX.Element> = {
    dashboard: <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="2" fill={color} opacity=".9"/><rect x="14" y="3" width="7" height="7" rx="2" fill={color} opacity=".9"/><rect x="3" y="14" width="7" height="7" rx="2" fill={color} opacity=".9"/><rect x="14" y="14" width="7" height="7" rx="2" fill={color} opacity=".9"/></svg>,
    people: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>,
    assignment: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>,
    chat: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>,
    group: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 12.75c1.63 0 3.07.39 4.24.9 1.08.48 1.76 1.56 1.76 2.73V18H6v-1.61c0-1.18.68-2.26 1.76-2.73 1.17-.52 2.61-.91 4.24-.91zM4 13c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm1.13 1.1c-.37-.06-.74-.1-1.13-.1-.99 0-1.93.21-2.78.58C.48 14.9 0 15.62 0 16.43V18h4.5v-1.61c0-.83.23-1.61.63-2.29zM20 13c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm4 3.43c0-.81-.48-1.53-1.22-1.85-.85-.37-1.79-.58-2.78-.58-.39 0-.76.04-1.13.1.4.68.63 1.46.63 2.29V18H24v-1.57zM12 6c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3z"/></svg>,
    share: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/></svg>,
    update: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M21 10.12h-6.78l2.74-2.82c-2.73-2.7-7.15-2.8-9.88-.1-2.73 2.71-2.73 7.08 0 9.79 2.73 2.71 7.15 2.71 9.88 0C18.32 15.65 19 14.08 19 12.1h2c0 1.98-.88 4.55-2.64 6.29-3.51 3.48-9.21 3.48-12.72 0-3.5-3.47-3.53-9.11-.02-12.58 3.51-3.47 9.14-3.47 12.65 0L21 3v7.12z"/></svg>,
    insights: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z"/></svg>,
    science: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M19.8 18.4L14 10.67V6.5l1.35-1.69c.26-.33.03-.81-.39-.81H9.04c-.42 0-.65.48-.39.81L10 6.5v4.17L4.2 18.4c-.49.66-.02 1.6.8 1.6h14c.82 0 1.29-.94.8-1.6z"/></svg>,
    settings: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.57 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>,
    help: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/></svg>,
    bell: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>,
    search: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>,
    chevronDown: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M7 10l5 5 5-5z"/></svg>,
    chevronRight: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>,
    add: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>,
    filter: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"/></svg>,
    download: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>,
    lock: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>,
    mic: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.42 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z"/></svg>,
    send: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>,
    arrowRight: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>,
    arrowLeft: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/></svg>,
    person: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>,
    shield: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>,
    heart: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>,
    star: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>,
    collapse: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M11 19V5l-7 7zm9-14v14l-7-7z"/></svg>,
    warning: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>,
    info: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>,
    trending: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/></svg>,
    qr: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M3 11h8V3H3v8zm2-6h4v4H5V5zM3 21h8v-8H3v8zm2-6h4v4H5v-4zm8-12v8h8V3h-8zm6 6h-4V5h4v4zm-6 14h2v-2h-2v2zm4-4h-2v2h2v4h-4v-2h-2v4h8v-8h-2v4zm0-4h2v-2h-2v2zm-6 2h2v-2h-2v2z"/></svg>,
    pause: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>,
    play: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M8 5v14l11-7z"/></svg>,
    close: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>,
    more: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>,
    repeat: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>,
    globe: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>,
    exit: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5c-1.11 0-2 .9-2 2v4h2V5h14v14H5v-4H3v4c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/></svg>,
    goal: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>,
    calendar: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M20 3h-1V1h-2v2H7V1H5v2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 18H4V8h16v13z"/></svg>,
    copy: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>,
    link: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>,
    skip: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M6 18l8.5-6L6 6v12zm2-8.14L11.03 12 8 14.14V9.86zM16 6h2v12h-2z"/></svg>,
  }
  return icons[name] || <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><circle cx="12" cy="12" r="4"/></svg>
}

// ─── Shared components ────────────────────────────────────────────────────────
const Chip = ({ label, color }: { label: string; color: 'teal' | 'green' | 'amber' | 'red' | 'blue' | 'muted' | 'navy' }) => {
  const styles: Record<string, { bg: string; text: string }> = {
    teal: { bg: C.tealSoft, text: C.teal },
    green: { bg: C.greenSoft, text: C.green },
    amber: { bg: C.amberSoft, text: '#B87B00' },
    red: { bg: C.redSoft, text: C.red },
    blue: { bg: C.blueSoft, text: C.action },
    muted: { bg: '#F0F2F5', text: C.secondary },
    navy: { bg: '#E8ECF1', text: C.navy },
  }
  const s = styles[color]
  return (
    <span style={{ background: s.bg, color: s.text, fontSize: 12, fontWeight: 600, padding: '3px 10px', borderRadius: 99, display: 'inline-block', whiteSpace: 'nowrap' }}>
      {label}
    </span>
  )
}

const StatusDot = ({ color }: { color: string }) => (
  <span style={{ width: 8, height: 8, borderRadius: 4, background: color, display: 'inline-block', flexShrink: 0 }} />
)

const Btn = ({ label, icon, variant = 'primary', small = false, onClick }: {
  label: string; icon?: string; variant?: 'primary' | 'secondary' | 'ghost' | 'teal' | 'danger'; small?: boolean; onClick?: () => void
}) => {
  const [hovered, setHovered] = useState(false)
  const styles: Record<string, { bg: string; text: string; border: string; hoverBg: string }> = {
    primary: { bg: C.action, text: '#fff', border: 'transparent', hoverBg: '#1d4ed8' },
    teal: { bg: C.teal, text: '#fff', border: 'transparent', hoverBg: '#0d8f8f' },
    secondary: { bg: '#fff', text: C.text, border: C.border, hoverBg: '#f4f6f9' },
    ghost: { bg: 'transparent', text: C.secondary, border: 'transparent', hoverBg: '#f0f2f5' },
    danger: { bg: C.redSoft, text: C.red, border: 'transparent', hoverBg: '#fad9db' },
  }
  const s = styles[variant]
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        background: hovered ? s.hoverBg : s.bg, color: s.text,
        border: `1px solid ${s.border}`, borderRadius: 12, cursor: 'pointer',
        padding: small ? '6px 12px' : '9px 16px',
        fontSize: small ? 13 : 14, fontWeight: 600, fontFamily: 'Inter, sans-serif',
        transition: 'all 0.15s ease', whiteSpace: 'nowrap',
      }}
    >
      {icon && <Icon name={icon} size={16} color={s.text} />}
      {label}
    </button>
  )
}

const Card = ({ children, style = {} }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <div style={{
    background: C.card, borderRadius: 18, border: `1px solid ${C.border}`,
    boxShadow: '0 6px 24px rgba(20,35,55,0.06)', padding: 24, ...style
  }}>
    {children}
  </div>
)

// ─── Sidebar ──────────────────────────────────────────────────────────────────
const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'participants', label: 'Participants', icon: 'people' },
  { id: 'screenings', label: 'Screenings', icon: 'assignment' },
  { id: 'support', label: 'Support requests', icon: 'chat' },
  { id: 'professionals', label: 'Professionals', icon: 'group' },
  { id: 'referrals', label: 'Referrals', icon: 'share' },
  { id: 'followup', label: 'Follow-up', icon: 'update' },
  { id: 'reports', label: 'Reports', icon: 'insights' },
  { id: 'research', label: 'Research', icon: 'science' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
]

const Sidebar = ({ active, onNav }: { active: string; onNav: (id: string) => void }) => {
  const [collapsed, setCollapsed] = useState(false)
  const w = collapsed ? 72 : 236
  return (
    <div style={{
      width: w, minHeight: '100vh', background: 'linear-gradient(180deg,#0B1F33 0%,#152A3F 100%)',
      display: 'flex', flexDirection: 'column', flexShrink: 0, transition: 'width 0.2s ease', overflow: 'hidden',
    }}>
      {/* Logo */}
      <div style={{ padding: collapsed ? '24px 0' : '24px 20px', display: 'flex', alignItems: 'center', gap: 8, justifyContent: collapsed ? 'center' : 'flex-start' }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: C.teal, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon name="shield" size={18} color="#fff" />
        </div>
        {!collapsed && (
          <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 18, color: '#fff', letterSpacing: '-0.3px' }}>
            Prevent<span style={{ color: C.teal }}>+</span>
          </span>
        )}
      </div>

      {/* Institution */}
      {!collapsed && (
        <div style={{ margin: '0 12px 16px', padding: '10px 12px', background: 'rgba(255,255,255,0.06)', borderRadius: 10, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontWeight: 500, marginBottom: 2 }}>Institution</div>
            <div style={{ fontSize: 13, color: '#fff', fontWeight: 600 }}>CHUK Kigali</div>
          </div>
          <Icon name="chevronDown" size={16} color="rgba(255,255,255,0.4)" />
        </div>
      )}

      {/* Nav */}
      <nav style={{ flex: 1, padding: '0 8px' }}>
        {navItems.map(item => {
          const isActive = active === item.id
          return (
            <button key={item.id} onClick={() => onNav(item.id)}
              title={collapsed ? item.label : undefined}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 12,
                padding: collapsed ? '10px 0' : '10px 12px',
                justifyContent: collapsed ? 'center' : 'flex-start',
                borderRadius: 10, border: 'none', cursor: 'pointer', marginBottom: 2,
                background: isActive ? 'rgba(15,166,166,0.18)' : 'transparent',
                color: isActive ? C.teal : 'rgba(255,255,255,0.55)',
                transition: 'all 0.15s ease', fontFamily: 'Inter, sans-serif',
                fontSize: 14, fontWeight: isActive ? 600 : 400,
              }}
            >
              <Icon name={item.icon} size={20} color={isActive ? C.teal : 'rgba(255,255,255,0.55)'} />
              {!collapsed && item.label}
              {isActive && !collapsed && <div style={{ width: 3, height: 16, background: C.teal, borderRadius: 2, marginLeft: 'auto' }} />}
            </button>
          )
        })}
      </nav>

      {/* Bottom */}
      <div style={{ padding: '12px 8px 20px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        {!collapsed && (
          <>
            <button style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'transparent', color: 'rgba(255,255,255,0.45)', fontSize: 14, fontFamily: 'Inter, sans-serif' }}>
              <Icon name="help" size={20} color="rgba(255,255,255,0.45)" />
              Help and support
            </button>
          </>
        )}
        <button onClick={() => setCollapsed(!collapsed)}
          style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', justifyContent: collapsed ? 'center' : 'flex-start', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'transparent', color: 'rgba(255,255,255,0.35)', fontSize: 14, fontFamily: 'Inter, sans-serif' }}>
          <Icon name="collapse" size={20} color="rgba(255,255,255,0.35)" />
          {!collapsed && 'Collapse sidebar'}
        </button>
      </div>
    </div>
  )
}

// ─── Top bar ──────────────────────────────────────────────────────────────────
const TopBar = ({ title }: { title: string }) => (
  <div style={{ height: 60, background: '#fff', borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', padding: '0 28px', gap: 16, flexShrink: 0 }}>
    <div style={{ flex: 1 }}>
      <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 18, color: C.text }}>{title}</span>
    </div>
    {/* Search */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: C.bg, borderRadius: 10, border: `1px solid ${C.border}`, padding: '7px 12px', width: 240 }}>
      <Icon name="search" size={16} color={C.muted} />
      <span style={{ fontSize: 14, color: C.muted, fontFamily: 'Inter, sans-serif' }}>Search…</span>
    </div>
    {/* Notif */}
    <div style={{ position: 'relative', cursor: 'pointer', width: 36, height: 36, borderRadius: 10, background: C.bg, border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon name="bell" size={18} color={C.secondary} />
      <div style={{ position: 'absolute', top: 8, right: 8, width: 8, height: 8, borderRadius: 4, background: C.red, border: '2px solid #fff' }} />
    </div>
    {/* Avatar */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
      <div style={{ width: 36, height: 36, borderRadius: 18, background: 'linear-gradient(135deg,#2563EB,#0FA6A6)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 14 }}>P</div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>Pierre Ndayisaba</div>
        <div style={{ fontSize: 11, color: C.muted }}>Programme Manager</div>
      </div>
      <Icon name="chevronDown" size={16} color={C.muted} />
    </div>
  </div>
)

// ─── Screen 1: Dashboard ──────────────────────────────────────────────────────
const screeningData = [
  { day: '1 Jul', count: 18 }, { day: '2', count: 24 }, { day: '3', count: 15 },
  { day: '4', count: 28 }, { day: '5', count: 32 }, { day: '8', count: 41 },
  { day: '9', count: 35 }, { day: '10', count: 38 }, { day: '11', count: 29 },
  { day: '12', count: 45 }, { day: '15', count: 52 }, { day: '16', count: 48 },
  { day: '17', count: 39 }, { day: '18', count: 55 }, { day: '19', count: 61 },
  { day: '22', count: 47 }, { day: '23', count: 53 }, { day: '24', count: 58 },
  { day: '25', count: 64 }, { day: '26', count: 70 }, { day: '29', count: 68 },
  { day: '30', count: 75 },
]

const KpiCard = ({ icon, metric, label, change, changeDir, sparkColor, detail }: {
  icon: string; metric: string; label: string; change: string; changeDir: 'up' | 'down' | 'neutral'; sparkColor: string; detail?: string
}) => {
  const changeColor = changeDir === 'up' ? C.green : changeDir === 'down' ? C.red : C.muted
  const miniData = [4, 6, 5, 8, 7, 9, 8, 11, 10, 12].map((v, i) => ({ v }))
  return (
    <Card style={{ padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: C.tealSoft, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={icon} size={20} color={C.teal} />
        </div>
        <div style={{ height: 32, width: 80 }}>
          <ResponsiveContainer><LineChart data={miniData}><Line type="monotone" dataKey="v" stroke={sparkColor} strokeWidth={2} dot={false} /></LineChart></ResponsiveContainer>
        </div>
      </div>
      <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 28, color: C.text, lineHeight: 1 }}>{metric}</div>
      <div style={{ fontSize: 13, color: C.secondary, fontWeight: 500, margin: '4px 0 8px' }}>{label}</div>
      <div style={{ fontSize: 12, color: changeColor, fontWeight: 600 }}>{change}</div>
      {detail && <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{detail}</div>}
    </Card>
  )
}

const Dashboard = () => {
  const [period, setPeriod] = useState<'daily' | 'weekly'>('daily')
  const healthItems = [
    { label: 'Screening completion', value: 87, status: 'on-track' },
    { label: 'Response time', value: 92, status: 'on-track' },
    { label: 'Referral completion', value: 74, status: 'monitor' },
    { label: 'Participant engagement', value: 81, status: 'on-track' },
    { label: 'Follow-up completion', value: 63, status: 'needs-attention' },
  ]
  const statusColors: Record<string, { bg: string; text: string; label: string }> = {
    'on-track': { bg: C.greenSoft, text: C.green, label: 'On track' },
    'monitor': { bg: C.amberSoft, text: '#B87B00', label: 'Monitor' },
    'needs-attention': { bg: C.redSoft, text: C.red, label: 'Needs attention' },
  }
  const activity = [
    { id: 'PX-3821', event: 'Screening completed', time: '2 min ago', icon: 'check', color: C.green },
    { id: 'PX-4490', event: 'Support request received', time: '14 min ago', icon: 'chat', color: C.action },
    { id: 'PX-2271', event: 'Referral accepted by provider', time: '31 min ago', icon: 'share', color: C.teal },
    { id: 'PX-1893', event: 'Follow-up completed', time: '1 hr ago', icon: 'update', color: C.green },
    { id: 'PX-5104', event: 'Screening completed', time: '2 hr ago', icon: 'check', color: C.green },
  ]
  return (
    <div style={{ flex: 1, overflow: 'auto', padding: 28 }} className="scrollbar-fade">
      {/* Welcome */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 30, color: C.text, margin: 0 }}>Good morning, Pierre</h1>
          <p style={{ fontSize: 15, color: C.secondary, margin: '6px 0 0', fontFamily: 'Inter, sans-serif' }}>Here is what needs your attention and how your programme is performing today.</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 10, border: `1px solid ${C.border}`, padding: '8px 14px', fontSize: 13, color: C.secondary, cursor: 'pointer' }}>
            <Icon name="calendar" size={16} color={C.muted} />
            <span>1 Jul – 31 Jul 2026</span>
            <Icon name="chevronDown" size={16} color={C.muted} />
          </div>
        </div>
      </div>

      {/* KPI cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
        <KpiCard icon="people" metric="1,248" label="Active participants" change="+34 this week" changeDir="up" sparkColor={C.teal} />
        <KpiCard icon="assignment" metric="873" label="Completed screenings" change="+12% vs last month" changeDir="up" sparkColor={C.action} />
        <KpiCard icon="chat" metric="42" label="Open support requests" change="8 awaiting response" changeDir="neutral" sparkColor={C.amber} detail="Median wait: 18 min" />
        <KpiCard icon="trending" metric="18 min" label="Median response time" change="Within target (≤30 min)" changeDir="neutral" sparkColor={C.green} />
        <KpiCard icon="share" metric="74%" label="Referral completion" change="−6% vs last month" changeDir="down" sparkColor={C.red} />
        <KpiCard icon="star" metric="4.6/5" label="Participant trust rating" change="Stable this month" changeDir="neutral" sparkColor={C.amber} detail="Based on 312 ratings" />
      </div>

      {/* Chart + health */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, marginBottom: 24 }}>
        {/* Main chart */}
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
            <div>
              <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 18, color: C.text, margin: 0 }}>Screenings completed</h2>
              <p style={{ fontSize: 13, color: C.muted, margin: '4px 0 0' }}>Last 30 days · 7-day trend overlay</p>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {(['daily', 'weekly'] as const).map(p => (
                <button key={p} onClick={() => setPeriod(p)} style={{ padding: '5px 12px', borderRadius: 8, border: `1px solid ${period === p ? C.teal : C.border}`, background: period === p ? C.tealSoft : '#fff', color: period === p ? C.teal : C.secondary, fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={screeningData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }} barSize={14}>
              <CartesianGrid vertical={false} stroke={C.border} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: C.muted }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: C.muted }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: `1px solid ${C.border}`, fontSize: 12, fontFamily: 'Inter, sans-serif' }} />
              <Bar dataKey="count" fill={C.teal} radius={[4, 4, 0, 0]} name="Screenings" />
              <Line type="monotone" dataKey="count" stroke={C.action} strokeWidth={2} dot={false} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 20, marginTop: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: C.muted }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: C.teal }} />Daily screenings
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: C.muted }}>
              <div style={{ width: 12, height: 3, background: C.action, borderRadius: 2 }} />7-day trend
            </div>
          </div>
        </Card>

        {/* Programme health */}
        <Card>
          <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 18, color: C.text, margin: '0 0 20px' }}>Programme health</h2>
          {healthItems.map(item => {
            const s = statusColors[item.status]
            return (
              <div key={item.label} style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span style={{ fontSize: 13, color: C.text, fontWeight: 500 }}>{item.label}</span>
                  <span style={{ background: s.bg, color: s.text, fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 99 }}>{s.label}</span>
                </div>
                <div style={{ height: 6, background: '#EFF1F5', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${item.value}%`, background: item.status === 'needs-attention' ? C.red : item.status === 'monitor' ? C.amber : C.green, borderRadius: 3, transition: 'width 0.6s ease' }} />
                </div>
                <div style={{ fontSize: 11, color: C.muted, marginTop: 3 }}>{item.value}%</div>
              </div>
            )
          })}
        </Card>
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
        {/* Recent activity */}
        <Card style={{ padding: 20 }}>
          <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 16, color: C.text, margin: '0 0 16px' }}>Recent activity</h2>
          {activity.map((a, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: i < activity.length - 1 ? 14 : 0 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: `${a.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon name={a.icon} size={16} color={a.color} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, color: C.text, fontWeight: 500 }}>{a.event}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{a.id} · {a.time}</div>
              </div>
            </div>
          ))}
        </Card>

        {/* Quick actions */}
        <Card style={{ padding: 20 }}>
          <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 16, color: C.text, margin: '0 0 16px' }}>Quick actions</h2>
          {[
            { icon: 'assignment', label: 'Start screening campaign', sub: 'Create and configure a new campaign' },
            { icon: 'group', label: 'Invite staff', sub: 'Add counsellors or administrators' },
            { icon: 'chat', label: 'Review support requests', sub: '8 awaiting response' },
            { icon: 'download', label: 'Export programme report', sub: 'Last generated 3 days ago' },
          ].map((a, i) => (
            <button key={i} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 10, border: 'none', background: 'transparent', cursor: 'pointer', marginBottom: 4, textAlign: 'left' }}
              onMouseEnter={e => (e.currentTarget.style.background = C.bg)}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: C.blueSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon name={a.icon} size={18} color={C.action} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{a.label}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{a.sub}</div>
              </div>
            </button>
          ))}
        </Card>

        {/* Programme insights */}
        <Card style={{ padding: 20 }}>
          <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 16, color: C.text, margin: '0 0 4px' }}>Programme insights</h2>
          <p style={{ fontSize: 12, color: C.muted, marginBottom: 14 }}>System-generated · Updated daily</p>
          {[
            { icon: 'trending', color: C.green, bg: C.greenSoft, text: 'Screening completion increased by 12% compared to last month.' },
            { icon: 'warning', color: '#B87B00', bg: C.amberSoft, text: 'Follow-up completion is 11 points below the programme target of 75%.' },
            { icon: 'check', color: C.teal, bg: C.tealSoft, text: 'Average support response time remains within the 30-minute target.' },
          ].map((ins, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, padding: 12, background: ins.bg, borderRadius: 10, marginBottom: 8 }}>
              <Icon name={ins.icon} size={16} color={ins.color} />
              <span style={{ fontSize: 13, color: C.text, lineHeight: 1.5 }}>{ins.text}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  )
}

// ─── Screen 2: Participants ───────────────────────────────────────────────────
const participants = [
  { id: 'PX-3821', age: '15–17', site: 'Remera', screening: 'completed', support: 'none', referral: 'accepted', last: '2 days ago', pro: 'Dr. Mukasa' },
  { id: 'PX-4490', age: '18–24', site: 'Kicukiro', screening: 'in-progress', support: 'requested', referral: 'none', last: '14 min ago', pro: 'Marie Claire' },
  { id: 'PX-2271', age: '18–24', site: 'Gasabo', screening: 'completed', support: 'connected', referral: 'scheduled', last: '1 hr ago', pro: 'Dr. Mukasa' },
  { id: 'PX-1893', age: '15–17', site: 'Nyarugenge', screening: 'not-started', support: 'none', referral: 'none', last: '5 days ago', pro: 'Unassigned' },
  { id: 'PX-5104', age: '25–30', site: 'Remera', screening: 'completed', support: 'follow-up', referral: 'completed', last: '2 hr ago', pro: 'Alice Nziza' },
  { id: 'PX-8821', age: '18–24', site: 'Kicukiro', screening: 'completed', support: 'none', referral: 'none', last: '3 days ago', pro: 'Alice Nziza' },
  { id: 'PX-7312', age: '15–17', site: 'Gasabo', screening: 'in-progress', support: 'none', referral: 'none', last: '6 hr ago', pro: 'Marie Claire' },
  { id: 'PX-6009', age: '25–30', site: 'Remera', screening: 'completed', support: 'connected', referral: 'recommended', last: '1 day ago', pro: 'Dr. Mukasa' },
]

const screeningChip: Record<string, JSX.Element> = {
  'completed': <Chip label="Completed" color="green" />,
  'in-progress': <Chip label="In progress" color="blue" />,
  'not-started': <Chip label="Not started" color="muted" />,
}
const supportChip: Record<string, JSX.Element> = {
  'none': <Chip label="None" color="muted" />,
  'requested': <Chip label="Requested" color="amber" />,
  'connected': <Chip label="Connected" color="teal" />,
  'follow-up': <Chip label="Follow-up due" color="navy" />,
}
const referralChip: Record<string, JSX.Element> = {
  'none': <Chip label="None" color="muted" />,
  'recommended': <Chip label="Recommended" color="blue" />,
  'accepted': <Chip label="Accepted" color="teal" />,
  'scheduled': <Chip label="Scheduled" color="green" />,
  'completed': <Chip label="Completed" color="green" />,
}

const Participants = ({ onSelectParticipant }: { onSelectParticipant: () => void }) => {
  const [search, setSearch] = useState('')
  const filtered = participants.filter(p => p.id.toLowerCase().includes(search.toLowerCase()) || p.site.toLowerCase().includes(search.toLowerCase()))
  return (
    <div style={{ flex: 1, overflow: 'auto', padding: 28 }} className="scrollbar-fade">
      {/* Privacy notice */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: C.tealSoft, border: `1px solid ${C.teal}30`, borderRadius: 12, padding: '10px 16px', marginBottom: 20 }}>
        <Icon name="lock" size={16} color={C.teal} />
        <span style={{ fontSize: 13, color: C.teal, fontWeight: 500 }}>Participant names are not displayed. IDs are pseudonymous and cannot be used to identify individuals without institutional access controls.</span>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 10, border: `1px solid ${C.border}`, padding: '8px 14px', flex: 1 }}>
          <Icon name="search" size={16} color={C.muted} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by ID, site, or status…" style={{ border: 'none', outline: 'none', fontSize: 14, color: C.text, background: 'transparent', flex: 1, fontFamily: 'Inter, sans-serif' }} />
        </div>
        <Btn label="Filters" icon="filter" variant="secondary" />
        <Btn label="Saved views" icon="bookmark" variant="secondary" />
        <Btn label="Export" icon="download" variant="secondary" />
        <Btn label="Add participant" icon="add" variant="primary" />
      </div>

      {/* Table */}
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${C.border}` }}>
              {['Participant ID', 'Age group', 'Site', 'Screening status', 'Support status', 'Referral status', 'Last activity', 'Professional', 'Actions'].map(col => (
                <th key={col} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: C.muted, letterSpacing: '0.03em', background: C.bg }}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={p.id} style={{ borderBottom: i < filtered.length - 1 ? `1px solid ${C.border}` : 'none', transition: 'background 0.12s' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#FAFBFC')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                <td style={{ padding: '14px 16px' }}>
                  <button onClick={onSelectParticipant} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: 13, color: C.action }}>
                    {p.id}
                  </button>
                </td>
                <td style={{ padding: '14px 16px', fontSize: 13, color: C.text }}>{p.age}</td>
                <td style={{ padding: '14px 16px', fontSize: 13, color: C.text }}>{p.site}</td>
                <td style={{ padding: '14px 16px' }}>{screeningChip[p.screening]}</td>
                <td style={{ padding: '14px 16px' }}>{supportChip[p.support]}</td>
                <td style={{ padding: '14px 16px' }}>{referralChip[p.referral]}</td>
                <td style={{ padding: '14px 16px', fontSize: 13, color: C.muted }}>{p.last}</td>
                <td style={{ padding: '14px 16px', fontSize: 13, color: C.secondary }}>{p.pro}</td>
                <td style={{ padding: '14px 16px' }}>
                  <button style={{ padding: '5px 10px', borderRadius: 8, border: `1px solid ${C.border}`, background: '#fff', cursor: 'pointer', fontSize: 12, color: C.secondary, fontFamily: 'Inter, sans-serif' }}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ padding: 40, textAlign: 'center', color: C.muted }}>
            <Icon name="search" size={32} color={C.border} />
            <p style={{ marginTop: 12, fontSize: 14 }}>No participants match your search.</p>
          </div>
        )}
      </Card>
      <div style={{ marginTop: 16, fontSize: 13, color: C.muted }}>Showing {filtered.length} of {participants.length} participants</div>
    </div>
  )
}

// ─── Screen 3: Participant Profile ────────────────────────────────────────────
const ParticipantProfile = () => {
  const [tab, setTab] = useState('overview')
  const tabs = ['Overview', 'Screenings', 'Interventions', 'Support requests', 'Referrals', 'Follow-up', 'Activity log']
  const journey = ['Check in', 'Understand', 'Explore options', 'Connect', 'Follow up']
  const currentJourneyStep = 3 // 0-indexed
  return (
    <div style={{ flex: 1, overflow: 'auto', padding: 28 }} className="scrollbar-fade">
      {/* Header */}
      <Card style={{ marginBottom: 20, padding: '20px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: 'linear-gradient(135deg,#0FA6A6,#2563EB)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 20 }}>P</div>
            <div>
              <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 22, color: C.text }}>PX-4490</div>
              <div style={{ display: 'flex', gap: 12, marginTop: 6, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 13, color: C.secondary }}><strong>Age group:</strong> 18–24</span>
                <span style={{ color: C.border }}>·</span>
                <span style={{ fontSize: 13, color: C.secondary }}><strong>Site:</strong> Kicukiro</span>
                <span style={{ color: C.border }}>·</span>
                <span style={{ fontSize: 13, color: C.secondary }}><strong>Language:</strong> Kinyarwanda</span>
                <span style={{ color: C.border }}>·</span>
                <span style={{ fontSize: 13, color: C.secondary }}><strong>Assigned to:</strong> Marie Claire</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <Chip label="Consent given" color="green" />
            <Chip label="Active" color="teal" />
            <button style={{ padding: 8, borderRadius: 8, border: `1px solid ${C.border}`, background: '#fff', cursor: 'pointer' }}><Icon name="more" size={18} color={C.muted} /></button>
          </div>
        </div>

        {/* Journey timeline */}
        <div style={{ marginTop: 20, padding: '16px 20px', background: C.bg, borderRadius: 12 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.muted, marginBottom: 12, letterSpacing: '0.05em' }}>PARTICIPANT JOURNEY</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
            {journey.map((step, i) => (
              <div key={step} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 14, border: `2px solid ${i <= currentJourneyStep ? C.teal : C.border}`, background: i < currentJourneyStep ? C.teal : i === currentJourneyStep ? C.tealSoft : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 6 }}>
                    {i < currentJourneyStep ? <Icon name="check" size={14} color="#fff" /> : <div style={{ width: 8, height: 8, borderRadius: 4, background: i === currentJourneyStep ? C.teal : C.border }} />}
                  </div>
                  <span style={{ fontSize: 11, fontWeight: i === currentJourneyStep ? 700 : 500, color: i <= currentJourneyStep ? C.text : C.muted, textAlign: 'center' }}>{step}</span>
                </div>
                {i < journey.length - 1 && <div style={{ height: 2, flex: 0.5, background: i < currentJourneyStep ? C.teal : C.border, marginBottom: 20 }} />}
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 2, marginBottom: 20, background: '#fff', borderRadius: 12, padding: 4, border: `1px solid ${C.border}`, boxShadow: '0 6px 24px rgba(20,35,55,0.06)', width: 'fit-content' }}>
        {tabs.map(t => {
          const isActive = tab === t.toLowerCase().replace(/ /g, '-')
          return (
            <button key={t} onClick={() => setTab(t.toLowerCase().replace(/ /g, '-'))}
              style={{ padding: '8px 16px', borderRadius: 9, border: 'none', background: isActive ? C.tealSoft : 'transparent', color: isActive ? C.teal : C.secondary, fontSize: 13, fontWeight: isActive ? 700 : 500, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: 'Inter, sans-serif' }}>
              {t}
            </button>
          )
        })}
      </div>

      {/* Overview content */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Card>
          <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 16, color: C.text, margin: '0 0 16px' }}>Current status</h3>
          {[
            { label: 'Journey stage', value: 'Explore options', icon: 'trending' },
            { label: 'Most recent screening', value: '23 Jul 2026', icon: 'assignment' },
            { label: 'Support status', value: 'Request received', icon: 'chat' },
            { label: 'Next follow-up', value: '6 Aug 2026', icon: 'calendar' },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: `1px solid ${C.border}` }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Icon name={item.icon} size={16} color={C.muted} />
                <span style={{ fontSize: 13, color: C.secondary }}>{item.label}</span>
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{item.value}</span>
            </div>
          ))}
        </Card>

        <Card>
          <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 16, color: C.text, margin: '0 0 16px' }}>Privacy and consent</h3>
          {[
            { label: 'Consent status', value: 'Given', color: C.green },
            { label: 'Consent date', value: '15 Jul 2026', color: C.text },
            { label: 'Data sharing', value: 'Programme only', color: C.text },
            { label: 'Research participation', value: 'Opted in', color: C.teal },
            { label: 'Right to withdraw', value: 'Active', color: C.text },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: `1px solid ${C.border}` }}>
              <span style={{ fontSize: 13, color: C.secondary }}>{item.label}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: item.color }}>{item.value}</span>
            </div>
          ))}
          <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
            <Btn label="Update consent" variant="secondary" small />
            <Btn label="Withdraw" variant="ghost" small />
          </div>
        </Card>
      </div>
    </div>
  )
}

// ─── Screen 4: Support Queue ──────────────────────────────────────────────────
const supportRequests = [
  { id: 'SR-0841', pid: 'PX-4490', lang: 'Kinyarwanda', channel: 'Text', wait: '14 min', status: 'waiting', assignee: null, priority: 'high', flag: true },
  { id: 'SR-0840', pid: 'PX-7812', lang: 'English', channel: 'Voice', wait: '32 min', status: 'waiting', assignee: null, priority: 'high', flag: false },
  { id: 'SR-0839', pid: 'PX-3301', lang: 'Kinyarwanda', channel: 'Text', wait: '1 hr', status: 'connected', assignee: 'Marie Claire', priority: 'medium', flag: false },
  { id: 'SR-0838', pid: 'PX-2271', lang: 'French', channel: 'Text', wait: '2 hr', status: 'connected', assignee: 'Dr. Mukasa', priority: 'low', flag: false },
  { id: 'SR-0837', pid: 'PX-9920', lang: 'English', channel: 'Text', wait: '3 hr', status: 'follow-up', assignee: 'Alice Nziza', priority: 'low', flag: false },
]

const SupportQueue = () => {
  const [selected, setSelected] = useState<typeof supportRequests[0] | null>(null)
  const [filter, setFilter] = useState<'all' | 'waiting' | 'connected' | 'follow-up'>('all')
  const filtered = filter === 'all' ? supportRequests : supportRequests.filter(r => r.status === filter)

  return (
    <div style={{ flex: 1, overflow: 'hidden', display: 'flex' }}>
      {/* Queue list */}
      <div style={{ flex: 1, overflow: 'auto', padding: 28 }} className="scrollbar-fade">
        {/* Filters */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          {(['all', 'waiting', 'connected', 'follow-up'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{ padding: '8px 16px', borderRadius: 99, border: `1px solid ${filter === f ? C.teal : C.border}`, background: filter === f ? C.tealSoft : '#fff', color: filter === f ? C.teal : C.secondary, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter, sans-serif', textTransform: 'capitalize' }}>
              {f === 'all' ? `All (${supportRequests.length})` : f === 'waiting' ? `Waiting for response (${supportRequests.filter(r => r.status === 'waiting').length})` : f === 'connected' ? `Professional connected (${supportRequests.filter(r => r.status === 'connected').length})` : `Follow-up scheduled (${supportRequests.filter(r => r.status === 'follow-up').length})`}
            </button>
          ))}
        </div>

        {/* Cards */}
        {filtered.map(req => (
          <Card key={req.id} style={{ marginBottom: 12, padding: 20, cursor: 'pointer', border: selected?.id === req.id ? `1.5px solid ${C.teal}` : `1px solid ${C.border}` }}
            onClick={() => setSelected(req)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                {req.flag && <div style={{ padding: '2px 8px', background: C.redSoft, borderRadius: 99, fontSize: 11, fontWeight: 700, color: C.red, flexShrink: 0 }}>Additional support recommended</div>}
              </div>
              <div style={{ fontSize: 12, color: C.muted }}>Waiting {req.wait}</div>
            </div>
            <div style={{ display: 'flex', gap: 16, marginTop: 8, alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: C.text }}>{req.pid}</div>
                <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{req.id} · {req.channel} · {req.lang}</div>
              </div>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
                {req.status === 'waiting' && <Chip label="Waiting for response" color="amber" />}
                {req.status === 'connected' && <Chip label="Professional connected" color="teal" />}
                {req.status === 'follow-up' && <Chip label="Follow-up scheduled" color="blue" />}
                {req.assignee && <span style={{ fontSize: 12, color: C.secondary }}>{req.assignee}</span>}
              </div>
            </div>
            {req.status === 'waiting' && (
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <Btn label="Accept request" variant="teal" small />
                <Btn label="Reassign" variant="secondary" small />
                <Btn label="Start conversation" variant="secondary" small />
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Side panel */}
      {selected && (
        <div style={{ width: 340, borderLeft: `1px solid ${C.border}`, background: '#fff', overflow: 'auto', padding: 24 }} className="scrollbar-fade">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 16, color: C.text, margin: 0 }}>{selected.pid}</h3>
            <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <Icon name="close" size={20} color={C.muted} />
            </button>
          </div>
          {[
            { label: 'Request ID', value: selected.id },
            { label: 'Language', value: selected.lang },
            { label: 'Channel', value: selected.channel },
            { label: 'Waiting', value: selected.wait },
            { label: 'Priority', value: selected.priority },
            { label: 'Assigned to', value: selected.assignee || 'Unassigned' },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px solid ${C.border}`, fontSize: 13 }}>
              <span style={{ color: C.muted }}>{item.label}</span>
              <span style={{ fontWeight: 600, color: C.text }}>{item.value}</span>
            </div>
          ))}
          <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Btn label="Accept request" variant="teal" />
            <Btn label="Start conversation" variant="primary" />
            <Btn label="Offer referral" variant="secondary" />
            <Btn label="Schedule follow-up" variant="secondary" />
            <Btn label="Reassign" variant="ghost" />
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Screen 5: Referrals ──────────────────────────────────────────────────────
const referralStages = ['Recommended', 'Consent requested', 'Accepted', 'Apt. scheduled', 'Service reached', 'Follow-up required', 'Closed']
const referrals = [
  { id: 'RF-1041', pid: 'PX-3821', stage: 1, service: 'Alcohol counselling', provider: 'CARAES Ndera', location: 'Kigali', date: '24 Jul', apt: '2 Aug' },
  { id: 'RF-1040', pid: 'PX-2271', stage: 2, service: 'Mental health support', provider: 'RBC Mental Health', location: 'Gasabo', date: '22 Jul', apt: '5 Aug' },
  { id: 'RF-1039', pid: 'PX-5104', stage: 4, service: 'Substance use programme', provider: 'KSPH', location: 'Remera', date: '18 Jul', apt: '30 Jul' },
  { id: 'RF-1038', pid: 'PX-6009', stage: 0, service: 'Peer support group', provider: 'MJAFT Rwanda', location: 'Remera', date: '26 Jul', apt: '–' },
]

const Referrals = () => {
  const [view, setView] = useState<'kanban' | 'table'>('kanban')
  return (
    <div style={{ flex: 1, overflow: 'auto', padding: 28 }} className="scrollbar-fade">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {(['kanban', 'table'] as const).map(v => (
            <button key={v} onClick={() => setView(v)}
              style={{ padding: '8px 16px', borderRadius: 10, border: `1px solid ${view === v ? C.teal : C.border}`, background: view === v ? C.tealSoft : '#fff', color: view === v ? C.teal : C.secondary, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter, sans-serif', textTransform: 'capitalize' }}>
              {v}
            </button>
          ))}
        </div>
        <div style={{ fontSize: 12, color: C.amber, display: 'flex', alignItems: 'center', gap: 6, background: C.amberSoft, padding: '6px 12px', borderRadius: 8 }}>
          <Icon name="lock" size={14} color={C.amber} />
          Participant consent required before sharing information with providers
        </div>
      </div>

      {view === 'kanban' ? (
        <div style={{ display: 'flex', gap: 12, overflow: 'auto', paddingBottom: 8 }}>
          {referralStages.map((stage, si) => {
            const stageRefs = referrals.filter(r => r.stage === si)
            return (
              <div key={stage} style={{ minWidth: 220, background: C.bg, borderRadius: 14, padding: 12, flexShrink: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.muted, marginBottom: 12, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  {stage} <span style={{ background: '#E3E8EF', color: C.secondary, borderRadius: 99, padding: '1px 6px', fontSize: 11 }}>{stageRefs.length}</span>
                </div>
                {stageRefs.map(ref => (
                  <div key={ref.id} style={{ background: '#fff', borderRadius: 12, padding: 14, marginBottom: 8, border: `1px solid ${C.border}`, boxShadow: '0 2px 8px rgba(20,35,55,0.04)' }}>
                    <div style={{ fontWeight: 700, fontSize: 13, color: C.text }}>{ref.pid}</div>
                    <div style={{ fontSize: 12, color: C.secondary, marginTop: 2 }}>{ref.service}</div>
                    <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>{ref.provider}</div>
                    <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{ref.location} · {ref.date}</div>
                    {ref.apt !== '–' && <div style={{ fontSize: 11, color: C.action, marginTop: 4 }}>Apt: {ref.apt}</div>}
                  </div>
                ))}
                {stageRefs.length === 0 && (
                  <div style={{ padding: '16px 0', textAlign: 'center', fontSize: 12, color: C.border }}>No referrals</div>
                )}
              </div>
            )
          })}
        </div>
      ) : (
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                {['ID', 'Participant', 'Stage', 'Service', 'Provider', 'Location', 'Referral date', 'Appointment', 'Notes'].map(col => (
                  <th key={col} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: C.muted, background: C.bg }}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {referrals.map((r, i) => (
                <tr key={r.id} style={{ borderBottom: i < referrals.length - 1 ? `1px solid ${C.border}` : 'none' }}>
                  <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 700, color: C.action }}>{r.id}</td>
                  <td style={{ padding: '12px 16px', fontSize: 13, color: C.text }}>{r.pid}</td>
                  <td style={{ padding: '12px 16px' }}><Chip label={referralStages[r.stage]} color={r.stage >= 4 ? 'green' : r.stage >= 2 ? 'teal' : 'blue'} /></td>
                  <td style={{ padding: '12px 16px', fontSize: 13, color: C.text }}>{r.service}</td>
                  <td style={{ padding: '12px 16px', fontSize: 13, color: C.secondary }}>{r.provider}</td>
                  <td style={{ padding: '12px 16px', fontSize: 13, color: C.secondary }}>{r.location}</td>
                  <td style={{ padding: '12px 16px', fontSize: 13, color: C.muted }}>{r.date}</td>
                  <td style={{ padding: '12px 16px', fontSize: 13, color: C.muted }}>{r.apt}</td>
                  <td style={{ padding: '12px 16px' }}><button style={{ fontSize: 12, color: C.action, background: 'none', border: 'none', cursor: 'pointer' }}>View notes</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  )
}

// ─── Screen 6: Screenings ─────────────────────────────────────────────────────
const campaigns = [
  { name: 'AUDIT-C Wave 3', status: 'active', sites: 3, invited: 412, started: 298, completed: 241, rate: 59 },
  { name: 'Cannabis use – Kicukiro', status: 'active', sites: 1, invited: 120, started: 89, completed: 72, rate: 60 },
  { name: 'Mental wellbeing check-in', status: 'draft', sites: 2, invited: 0, started: 0, completed: 0, rate: 0 },
  { name: 'ASSIST baseline – Gasabo', status: 'paused', sites: 1, invited: 200, started: 145, completed: 130, rate: 65 },
]

const Screenings = () => (
  <div style={{ flex: 1, overflow: 'auto', padding: 28 }} className="scrollbar-fade">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
      <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 22, color: C.text, margin: 0 }}>Screening campaigns</h2>
      <Btn label="Create campaign" icon="add" variant="primary" />
    </div>

    {/* Campaign cards */}
    <div style={{ display: 'grid', gap: 14 }}>
      {campaigns.map(c => (
        <Card key={c.name} style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 16, color: C.text }}>{c.name}</span>
                <Chip label={c.status.charAt(0).toUpperCase() + c.status.slice(1)} color={c.status === 'active' ? 'green' : c.status === 'paused' ? 'amber' : 'muted'} />
              </div>
              <span style={{ fontSize: 13, color: C.muted }}>{c.sites} site{c.sites !== 1 ? 's' : ''}</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {c.status === 'active' && (
                <>
                  <Btn label="Copy secure link" icon="link" variant="secondary" small />
                  <Btn label="QR code" icon="qr" variant="secondary" small />
                  <Btn label="View results" variant="primary" small />
                  <Btn label="Pause" icon="pause" variant="ghost" small />
                </>
              )}
              {c.status === 'draft' && <Btn label="Configure & launch" variant="teal" small />}
              {c.status === 'paused' && <Btn label="Resume" icon="play" variant="secondary" small />}
            </div>
          </div>
          {c.status !== 'draft' && (
            <div style={{ display: 'flex', gap: 32, marginTop: 16 }}>
              {[
                { label: 'Invited', value: c.invited },
                { label: 'Started', value: c.started },
                { label: 'Completed', value: c.completed },
                { label: 'Completion rate', value: `${c.rate}%` },
              ].map(m => (
                <div key={m.label}>
                  <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 22, color: C.text }}>{m.value}</div>
                  <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{m.label}</div>
                </div>
              ))}
              <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ height: 6, background: '#EFF1F5', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${c.rate}%`, background: c.rate >= 70 ? C.green : c.rate >= 50 ? C.teal : C.amber, borderRadius: 3 }} />
                  </div>
                  <div style={{ fontSize: 11, color: C.muted, marginTop: 3 }}>Completion towards 80% target</div>
                </div>
              </div>
            </div>
          )}
        </Card>
      ))}
    </div>
  </div>
)

// ─── Screen 7: Reports ───────────────────────────────────────────────────────
const reportData = [
  { month: 'Feb', completion: 62, engagement: 58 },
  { month: 'Mar', completion: 68, engagement: 63 },
  { month: 'Apr', completion: 71, engagement: 67 },
  { month: 'May', completion: 75, engagement: 72 },
  { month: 'Jun', completion: 79, engagement: 74 },
  { month: 'Jul', completion: 87, engagement: 81 },
]
const riskDist = [
  { name: 'Low concern', value: 54, color: C.green },
  { name: 'Some concern', value: 29, color: C.amber },
  { name: 'Higher concern', value: 17, color: C.red },
]

const Reports = () => (
  <div style={{ flex: 1, overflow: 'auto', padding: 28 }} className="scrollbar-fade">
    {/* Controls */}
    <div style={{ display: 'flex', gap: 12, marginBottom: 24, alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 10, border: `1px solid ${C.border}`, padding: '8px 14px' }}>
        <Icon name="calendar" size={16} color={C.muted} />
        <span style={{ fontSize: 13, color: C.secondary }}>Feb – Jul 2026</span>
        <Icon name="chevronDown" size={16} color={C.muted} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 10, border: `1px solid ${C.border}`, padding: '8px 14px' }}>
        <span style={{ fontSize: 13, color: C.secondary }}>All sites</span>
        <Icon name="chevronDown" size={16} color={C.muted} />
      </div>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
        <Btn label="Download PDF" icon="download" variant="secondary" />
        <Btn label="Export CSV" icon="download" variant="secondary" />
        <Btn label="Schedule report" icon="calendar" variant="secondary" />
      </div>
    </div>

    {/* Summary KPIs */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14, marginBottom: 24 }}>
      {[
        { label: 'Screenings completed', value: '1,872', sub: 'across 4 sites' },
        { label: 'Intervention completion', value: '81%', sub: '+9% vs prev. period' },
        { label: 'Support demand', value: '214 requests', sub: 'Median wait: 19 min' },
        { label: 'Referral outcomes', value: '72%', sub: 'service reached' },
        { label: 'Follow-up rate', value: '63%', sub: 'below 75% target' },
      ].map(m => (
        <Card key={m.label} style={{ padding: 16 }}>
          <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 24, color: C.text }}>{m.value}</div>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.secondary, marginTop: 4 }}>{m.label}</div>
          <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{m.sub}</div>
        </Card>
      ))}
    </div>

    {/* Charts row */}
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
      <Card>
        <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 16, color: C.text, margin: '0 0 20px' }}>Screening completion and engagement over time</h3>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={reportData} margin={{ left: -20 }}>
            <defs>
              <linearGradient id="gc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={C.teal} stopOpacity={0.15} />
                <stop offset="95%" stopColor={C.teal} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="ge" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={C.action} stopOpacity={0.1} />
                <stop offset="95%" stopColor={C.action} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={C.border} vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: C.muted }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 11, fill: C.muted }} tickLine={false} axisLine={false} domain={[0, 100]} />
            <Tooltip contentStyle={{ borderRadius: 10, border: `1px solid ${C.border}`, fontSize: 12 }} />
            <Area type="monotone" dataKey="completion" stroke={C.teal} fill="url(#gc)" strokeWidth={2} name="Completion %" />
            <Area type="monotone" dataKey="engagement" stroke={C.action} fill="url(#ge)" strokeWidth={2} name="Engagement %" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <Card>
        <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 16, color: C.text, margin: '0 0 20px' }}>Screening concern distribution</h3>
        <p style={{ fontSize: 12, color: C.muted, marginBottom: 16 }}>Aggregated programme data · No individual identifiers</p>
        <ResponsiveContainer width="100%" height={160}>
          <PieChart>
            <Pie data={riskDist} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={2} dataKey="value">
              {riskDist.map((entry, i) => <Cell key={i} fill={entry.color} />)}
            </Pie>
            <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
          {riskDist.map(d => (
            <div key={d.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <div style={{ width: 10, height: 10, borderRadius: 5, background: d.color }} />
                <span style={{ fontSize: 13, color: C.secondary }}>{d.name}</span>
              </div>
              <span style={{ fontWeight: 700, fontSize: 13, color: C.text }}>{d.value}%</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  </div>
)

// ─── Screen 8: Research Workspace ────────────────────────────────────────────
const Research = () => (
  <div style={{ flex: 1, overflow: 'auto', padding: 28 }} className="scrollbar-fade">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
      <div>
        <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 22, color: C.text, margin: 0 }}>Research workspace</h2>
        <p style={{ fontSize: 13, color: C.muted, marginTop: 4 }}>De-identified data only · Separated from operational records</p>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <Btn label="Export de-identified dataset" icon="download" variant="primary" />
        <Btn label="Lock dataset" icon="lock" variant="secondary" />
      </div>
    </div>

    {/* Ethics banner */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: C.amberSoft, border: `1px solid ${C.amber}40`, borderRadius: 12, padding: '12px 16px', marginBottom: 20 }}>
      <Icon name="calendar" size={18} color={C.amber} />
      <div>
        <span style={{ fontSize: 13, fontWeight: 700, color: '#B87B00' }}>Ethics approval expires 31 Dec 2026 </span>
        <span style={{ fontSize: 13, color: '#B87B00' }}>— renewal required before data collection can continue after that date.</span>
      </div>
    </div>

    {/* Study overview */}
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 24 }}>
      {[
        { label: 'Recruitment target', value: '500', sub: '312 enrolled · 62%', icon: 'people', color: C.teal },
        { label: 'Consent completion', value: '97%', sub: '303 of 312 enrolled', icon: 'check', color: C.green },
        { label: 'Questionnaire completion', value: '89%', sub: '4 with missing data', icon: 'assignment', color: C.action },
      ].map(m => (
        <Card key={m.label} style={{ padding: 20 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: `${m.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={m.icon} size={20} color={m.color} />
            </div>
            <div>
              <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 28, color: C.text }}>{m.value}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.secondary }}>{m.label}</div>
              <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{m.sub}</div>
            </div>
          </div>
        </Card>
      ))}
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
      <Card>
        <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 16, color: C.text, margin: '0 0 16px' }}>Data quality and export history</h3>
        {[
          { label: 'Missing data alert', value: '4 questionnaires with ≥20% missing', status: 'warning' },
          { label: 'Last export', value: '28 Jul 2026, 14:32 · Wave 2 complete', status: 'ok' },
          { label: 'Audit trail', value: '12 access events in the last 30 days', status: 'ok' },
          { label: 'Data dictionary', value: 'Version 3.1 · Updated 15 Jul 2026', status: 'ok' },
        ].map(item => (
          <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: `1px solid ${C.border}` }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <Icon name={item.status === 'warning' ? 'warning' : 'check'} size={16} color={item.status === 'warning' ? C.amber : C.green} />
              <span style={{ fontSize: 13, color: C.secondary }}>{item.label}</span>
            </div>
            <span style={{ fontSize: 13, color: C.text, fontWeight: 500 }}>{item.value}</span>
          </div>
        ))}
        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          <Btn label="Download data dictionary" icon="download" variant="secondary" small />
          <Btn label="Generate recruitment report" icon="insights" variant="secondary" small />
          <Btn label="View missing-data report" icon="warning" variant="secondary" small />
        </div>
      </Card>

      <Card>
        <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 16, color: C.text, margin: '0 0 16px' }}>Study documents</h3>
        {['Ethical clearance certificate', 'Research protocol v2.1', 'Participant information sheet (EN)', 'Participant information sheet (RW)', 'Data management plan'].map(doc => (
          <div key={doc} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: `1px solid ${C.border}`, fontSize: 13 }}>
            <span style={{ color: C.text }}>{doc}</span>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}><Icon name="download" size={16} color={C.muted} /></button>
          </div>
        ))}
      </Card>
    </div>
  </div>
)

// ─── Mobile wrapper ───────────────────────────────────────────────────────────
const MobileShell = ({ children, onBack }: { children: React.ReactNode; onBack?: () => void }) => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', flex: 1, background: C.bg, padding: '32px 0', overflow: 'auto' }} className="scrollbar-fade">
    <div style={{ width: 390, minHeight: 760, background: '#fff', borderRadius: 40, boxShadow: '0 24px 80px rgba(20,35,55,0.18)', overflow: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {/* Phone status bar */}
      <div style={{ background: '#fff', padding: '14px 28px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>9:41</span>
        <div style={{ width: 100, height: 28, background: '#0B1F33', borderRadius: 99, margin: '0 auto' }} />
        <div style={{ display: 'flex', gap: 6 }}>
          <Icon name="globe" size={14} color={C.text} />
          <Icon name="bell" size={14} color={C.text} />
        </div>
      </div>
      {onBack && (
        <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', cursor: 'pointer', padding: '12px 20px 0', color: C.teal, fontSize: 14, fontWeight: 600, fontFamily: 'Inter, sans-serif' }}>
          <Icon name="arrowLeft" size={18} color={C.teal} />
          Back
        </button>
      )}
      <div style={{ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column' }} className="scrollbar-fade">
        {children}
      </div>
      {/* Home indicator */}
      <div style={{ padding: '8px 0 16px', display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: 120, height: 5, borderRadius: 3, background: '#E3E8EF' }} />
      </div>
    </div>
  </div>
)

// ─── Screen 9: Youth Home ─────────────────────────────────────────────────────
const YouthHome = ({ onNavigate }: { onNavigate: (screen: string) => void }) => (
  <div style={{ padding: '20px 24px 0', flex: 1, display: 'flex', flexDirection: 'column' }}>
    {/* Header */}
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
      <div>
        <p style={{ fontSize: 13, color: C.muted, margin: 0 }}>Welcome back</p>
        <h1 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 24, color: C.text, margin: '2px 0 0' }}>Hi there</h1>
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <div style={{ padding: '5px 12px', background: C.tealSoft, borderRadius: 99, fontSize: 12, fontWeight: 600, color: C.teal, cursor: 'pointer' }}>
          English · RW
        </div>
        <Icon name="lock" size={20} color={C.muted} />
      </div>
    </div>

    {/* Progress */}
    <div style={{ background: C.bg, borderRadius: 14, padding: '14px 16px', marginBottom: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: C.secondary, marginBottom: 8 }}>
        <span>Your journey</span>
        <span style={{ color: C.teal, fontWeight: 700 }}>Step 2 of 5</span>
      </div>
      <div style={{ height: 6, background: C.border, borderRadius: 3 }}>
        <div style={{ width: '40%', height: '100%', background: `linear-gradient(90deg,${C.teal},${C.action})`, borderRadius: 3 }} />
      </div>
    </div>

    {/* Main card */}
    <div style={{ background: 'linear-gradient(135deg,#0B1F33,#152A3F)', borderRadius: 22, padding: 24, marginBottom: 20, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -20, right: -20, width: 120, height: 120, borderRadius: 60, background: 'rgba(15,166,166,0.15)' }} />
      <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, margin: '0 0 6px' }}>Ready when you are</p>
      <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 22, color: '#fff', margin: '0 0 20px' }}>How would you like to check in today?</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[
          { label: 'Continue my check-in', sub: 'Pick up where you left off', icon: 'arrowRight', action: 'screening' },
          { label: 'Talk using voice', sub: 'Speak your answers', icon: 'mic', action: 'coach' },
          { label: 'Type instead', sub: 'Chat with a prevention coach', icon: 'chat', action: 'coach' },
        ].map(opt => (
          <button key={opt.label} onClick={() => onNavigate(opt.action)}
            style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', background: 'rgba(255,255,255,0.1)', borderRadius: 14, border: 'none', cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.18)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(15,166,166,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon name={opt.icon} size={20} color={C.teal} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{opt.label}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{opt.sub}</div>
            </div>
            <Icon name="chevronRight" size={18} color="rgba(255,255,255,0.35)" style={{ marginLeft: 'auto' }} />
          </button>
        ))}
      </div>
    </div>

    {/* Privacy + exit */}
    <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
      <div style={{ flex: 1, padding: '12px 14px', background: C.tealSoft, borderRadius: 12, display: 'flex', gap: 8, alignItems: 'flex-start' }}>
        <Icon name="lock" size={16} color={C.teal} />
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.teal }}>Your privacy matters</div>
          <div style={{ fontSize: 11, color: C.secondary, marginTop: 2 }}>Your answers are confidential and only used to support you.</div>
        </div>
      </div>
      <button style={{ padding: '12px 14px', background: C.redSoft, borderRadius: 12, border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <Icon name="exit" size={18} color={C.red} />
        <span style={{ fontSize: 11, fontWeight: 700, color: C.red }}>Leave safely</span>
      </button>
    </div>

    <button style={{ width: '100%', padding: '12px', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: C.muted, fontSize: 13, fontFamily: 'Inter, sans-serif' }}>
      <Icon name="help" size={16} color={C.muted} />
      Need help? Talk to someone now
    </button>
  </div>
)

// ─── Screen 10: Conversational Coach ─────────────────────────────────────────
const coachMessages = [
  { from: 'coach', text: "Hi, I'm glad you're here. This is a safe space to talk. I'm your prevention coach — not a therapist or doctor, just someone here to understand and support you. Is it okay if we chat a little today?" },
  { from: 'user', text: "Yes, that's fine." },
  { from: 'coach', text: "Thank you for sharing that. Would it be okay if I ask one more question to understand how best to support you?" },
]

const Coach = () => {
  const [lang, setLang] = useState<'EN' | 'RW'>('EN')
  const [input, setInput] = useState('')
  const [recording, setRecording] = useState(false)
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: C.bg }}>
      {/* Header */}
      <div style={{ background: '#fff', padding: '12px 20px', borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>Prevention Coach</div>
          <div style={{ fontSize: 11, color: C.muted }}>Confidential · Not a clinical service</div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button onClick={() => setLang(lang === 'EN' ? 'RW' : 'EN')}
            style={{ padding: '5px 12px', background: C.tealSoft, borderRadius: 99, border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 700, color: C.teal }}>
            {lang === 'EN' ? 'English' : 'Kinyarwanda'}
          </button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}><Icon name="lock" size={18} color={C.muted} /></button>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflow: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 12 }} className="scrollbar-fade">
        {coachMessages.map((msg, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start' }}>
            {msg.from === 'coach' && (
              <div style={{ width: 32, height: 32, borderRadius: 10, background: 'linear-gradient(135deg,#0FA6A6,#2563EB)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 8, flexShrink: 0 }}>
                <Icon name="heart" size={16} color="#fff" />
              </div>
            )}
            <div style={{ maxWidth: '80%', padding: '12px 16px', borderRadius: msg.from === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px', background: msg.from === 'user' ? C.action : '#fff', color: msg.from === 'user' ? '#fff' : C.text, fontSize: 14, lineHeight: 1.55, border: msg.from === 'coach' ? `1px solid ${C.border}` : 'none', boxShadow: '0 2px 8px rgba(20,35,55,0.06)' }}>
              {msg.text}
            </div>
          </div>
        ))}
        <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
          <button style={{ padding: '8px 14px', background: '#fff', borderRadius: 99, border: `1px solid ${C.border}`, fontSize: 13, color: C.secondary, cursor: 'pointer' }}>Yes, of course</button>
          <button style={{ padding: '8px 14px', background: '#fff', borderRadius: 99, border: `1px solid ${C.border}`, fontSize: 13, color: C.secondary, cursor: 'pointer' }}>Not right now</button>
        </div>
      </div>

      {/* Controls */}
      <div style={{ background: '#fff', borderTop: `1px solid ${C.border}`, padding: '12px 16px' }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
          <button style={{ padding: '6px 12px', background: C.redSoft, borderRadius: 99, border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600, color: C.red, display: 'flex', alignItems: 'center', gap: 4 }}>
            <Icon name="person" size={14} color={C.red} />
            Request human support
          </button>
          <button style={{ padding: '6px 12px', background: C.bg, borderRadius: 99, border: 'none', cursor: 'pointer', fontSize: 12, color: C.secondary, display: 'flex', alignItems: 'center', gap: 4 }}>
            <Icon name="repeat" size={14} color={C.muted} />
            Repeat
          </button>
          <button style={{ padding: '6px 12px', background: C.bg, borderRadius: 99, border: 'none', cursor: 'pointer', fontSize: 12, color: C.secondary, display: 'flex', alignItems: 'center', gap: 4 }}>
            <Icon name="pause" size={14} color={C.muted} />
            Pause
          </button>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
          <div style={{ flex: 1, background: C.bg, borderRadius: 14, border: `1px solid ${C.border}`, padding: '10px 14px', display: 'flex', alignItems: 'center' }}>
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type your message…" style={{ flex: 1, background: 'none', border: 'none', outline: 'none', fontSize: 14, color: C.text, fontFamily: 'Inter, sans-serif' }} />
          </div>
          <button onClick={() => setRecording(!recording)} style={{ width: 44, height: 44, borderRadius: 22, background: recording ? C.red : C.teal, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon name="mic" size={20} color="#fff" />
          </button>
          <button style={{ width: 44, height: 44, borderRadius: 22, background: C.action, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon name="send" size={20} color="#fff" />
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Screen 11: Screening Questions ──────────────────────────────────────────
const questions = [
  { q: 'How often do you have a drink containing alcohol?', opts: ['Never', 'Monthly or less', '2–4 times a month', '2–3 times a week', '4 or more times a week'] },
  { q: 'How many standard drinks do you have on a typical day when you are drinking?', opts: ['1–2', '3–4', '5–6', '7–9', '10 or more'] },
]

const ScreeningQuestions = ({ onNext }: { onNext: () => void }) => {
  const [qIdx, setQIdx] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const total = 8
  const q = questions[Math.min(qIdx, questions.length - 1)]
  return (
    <div style={{ padding: '20px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
      {/* Progress */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: C.muted, marginBottom: 10 }}>
        <span>Question {qIdx + 1} of {total}</span>
        <button onClick={() => {}} style={{ background: 'none', border: 'none', color: C.muted, cursor: 'pointer', fontSize: 12, fontFamily: 'Inter, sans-serif' }}>Save and continue later</button>
      </div>
      <div style={{ height: 5, background: C.border, borderRadius: 3, marginBottom: 28, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${((qIdx + 1) / total) * 100}%`, background: `linear-gradient(90deg,${C.teal},${C.action})`, borderRadius: 3 }} />
      </div>

      <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 20, color: C.text, marginBottom: 8, lineHeight: 1.35 }}>{q.q}</h2>

      {qIdx === 1 && (
        <div style={{ background: C.tealSoft, borderRadius: 10, padding: '10px 14px', marginBottom: 16, display: 'flex', gap: 8 }}>
          <Icon name="info" size={16} color={C.teal} />
          <span style={{ fontSize: 12, color: C.teal }}>A standard drink equals about 10g of pure alcohol — e.g. one 330ml beer, one small glass of wine, or one tot of spirits.</span>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        {q.opts.map((opt, i) => (
          <button key={opt} onClick={() => setSelected(i)}
            style={{ padding: '16px 18px', borderRadius: 14, border: `1.5px solid ${selected === i ? C.teal : C.border}`, background: selected === i ? C.tealSoft : '#fff', cursor: 'pointer', textAlign: 'left', fontSize: 15, color: selected === i ? C.teal : C.text, fontWeight: selected === i ? 700 : 400, fontFamily: 'Inter, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'all 0.15s' }}>
            {opt}
            {selected === i && <Icon name="check" size={18} color={C.teal} />}
          </button>
        ))}
      </div>

      {/* Ethically permissible skip */}
      <button style={{ margin: '12px auto 0', display: 'block', background: 'none', border: 'none', color: C.muted, cursor: 'pointer', fontSize: 13, fontFamily: 'Inter, sans-serif', display: 'flex', alignItems: 'center', gap: 4 }}>
        <Icon name="skip" size={16} color={C.muted} />
        Prefer not to answer this question
      </button>

      {/* Nav */}
      <div style={{ display: 'flex', gap: 10, marginTop: 20, paddingBottom: 4 }}>
        {qIdx > 0 && (
          <button onClick={() => { setQIdx(qIdx - 1); setSelected(null) }}
            style={{ flex: 1, padding: '14px', borderRadius: 14, border: `1px solid ${C.border}`, background: '#fff', cursor: 'pointer', fontSize: 15, fontWeight: 700, color: C.secondary, fontFamily: 'Inter, sans-serif' }}>
            Back
          </button>
        )}
        <button
          onClick={() => { if (qIdx < total - 1) { setQIdx(qIdx + 1); setSelected(null) } else { onNext() } }}
          disabled={selected === null}
          style={{ flex: 2, padding: '14px', borderRadius: 14, border: 'none', background: selected !== null ? C.teal : C.border, cursor: selected !== null ? 'pointer' : 'not-allowed', fontSize: 15, fontWeight: 700, color: '#fff', fontFamily: 'Inter, sans-serif', transition: 'background 0.15s' }}>
          {qIdx < total - 1 ? 'Continue when ready' : 'See my results'}
        </button>
      </div>
    </div>
  )
}

// ─── Screen 12: Personalised Feedback ────────────────────────────────────────
const Feedback = ({ onNavigate }: { onNavigate: (s: string) => void }) => {
  const bands = [
    { label: 'Low concern', width: '58%', color: C.green, active: false },
    { label: 'Some concern', width: '26%', color: C.amber, active: true },
    { label: 'Higher concern', width: '16%', color: '#E8828A', active: false },
  ]
  return (
    <div style={{ padding: '20px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
      <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 22, color: C.text, marginBottom: 4 }}>Understanding your answers</h2>
      <p style={{ fontSize: 13, color: C.muted, marginBottom: 20 }}>Based on what you shared, here is a summary that may be helpful.</p>

      {/* Visual bands */}
      <div style={{ background: C.bg, borderRadius: 14, padding: 16, marginBottom: 20 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: C.muted, marginBottom: 10, letterSpacing: '0.04em' }}>WHERE YOUR ANSWERS FALL</div>
        <div style={{ display: 'flex', height: 14, borderRadius: 99, overflow: 'hidden', marginBottom: 12 }}>
          {bands.map(b => <div key={b.label} style={{ width: b.width, background: b.color }} />)}
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          {bands.map(b => (
            <div key={b.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <div style={{ width: 10, height: 10, borderRadius: 5, background: b.color, border: b.active ? `2px solid ${C.text}` : 'none' }} />
              <span style={{ fontSize: 11, color: b.active ? C.text : C.muted, fontWeight: b.active ? 700 : 400 }}>{b.label}{b.active ? ' (you)' : ''}</span>
            </div>
          ))}
        </div>
      </div>

      {[
        { title: 'What your answers suggest', text: 'Your answers suggest that alcohol may be playing a role in some aspects of your life. This is quite common, and noticing it is a meaningful first step.' },
        { title: 'What this may mean', text: 'You might benefit from some information and support. This does not mean anything is wrong — it means you are paying attention to your wellbeing.' },
        { title: 'Options you can consider', text: 'There are several paths available: reading some information, setting a personal goal, talking to a counsellor, or connecting with a local support service.' },
        { title: 'One small step', text: 'Many people find that simply deciding to check in like this makes a difference. You could try keeping a note of when and why you drink this week.' },
      ].map(section => (
        <div key={section.title} style={{ marginBottom: 16 }}>
          <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 15, color: C.text, marginBottom: 6 }}>{section.title}</h3>
          <p style={{ fontSize: 14, color: C.secondary, lineHeight: 1.6, margin: 0 }}>{section.text}</p>
        </div>
      ))}

      {/* Actions */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
        <button onClick={() => onNavigate('followup')} style={{ padding: '14px 16px', borderRadius: 14, background: C.teal, border: 'none', cursor: 'pointer', fontSize: 15, fontWeight: 700, color: '#fff', fontFamily: 'Inter, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <Icon name="goal" size={18} color="#fff" />
          Set a personal goal
        </button>
        <button onClick={() => onNavigate('support')} style={{ padding: '14px 16px', borderRadius: 14, background: C.blueSoft, border: 'none', cursor: 'pointer', fontSize: 15, fontWeight: 700, color: C.action, fontFamily: 'Inter, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <Icon name="person" size={18} color={C.action} />
          Request support
        </button>
        <button onClick={() => onNavigate('coach')} style={{ padding: '14px 16px', borderRadius: 14, background: C.bg, border: `1px solid ${C.border}`, cursor: 'pointer', fontSize: 14, fontWeight: 600, color: C.secondary, fontFamily: 'Inter, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <Icon name="chat" size={18} color={C.muted} />
          Continue privately
        </button>
      </div>
    </div>
  )
}

// ─── Screen 13: Follow-up Check-in ───────────────────────────────────────────
const followUpQuestions = [
  { q: 'How have things been since your last check-in?', opts: ['Much better', 'A little better', 'About the same', 'A little harder', 'Much harder'] },
  { q: "Were you able to try the plan you made?", opts: ["Yes, I tried it", "I tried part of it", "I meant to, but didn't get to it", "No, it didn't feel right"] },
  { q: "What got in the way?", opts: ["Nothing — it went well", "Stress or difficult feelings", "Social situations", "Didn't feel motivated", "Something else came up"] },
  { q: "Would support help right now?", opts: ["Yes — I'd like to talk to someone", "Maybe — tell me more", "Not right now", "I'm doing well and don't need it"] },
]

const FollowUp = () => {
  const [qIdx, setQIdx] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [done, setDone] = useState(false)
  const q = followUpQuestions[qIdx]

  if (done) {
    return (
      <div style={{ padding: '40px 24px', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div style={{ width: 72, height: 72, borderRadius: 36, background: C.tealSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
          <Icon name="check" size={36} color={C.teal} />
        </div>
        <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 24, color: C.text, marginBottom: 10 }}>Thank you for checking in</h2>
        <p style={{ fontSize: 15, color: C.secondary, lineHeight: 1.6, marginBottom: 28 }}>It takes courage to keep reflecting. Your responses have been saved privately. Your next follow-up is scheduled for 13 August 2026.</p>
        <button style={{ padding: '14px 28px', borderRadius: 14, background: C.teal, border: 'none', cursor: 'pointer', fontSize: 15, fontWeight: 700, color: '#fff', fontFamily: 'Inter, sans-serif' }}>Done</button>
      </div>
    )
  }

  return (
    <div style={{ padding: '20px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
      <p style={{ fontSize: 13, color: C.muted, marginBottom: 4 }}>Follow-up check-in · {qIdx + 1} of {followUpQuestions.length}</p>
      <div style={{ height: 5, background: C.border, borderRadius: 3, marginBottom: 24, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${((qIdx + 1) / followUpQuestions.length) * 100}%`, background: C.teal, borderRadius: 3, transition: 'width 0.3s ease' }} />
      </div>

      <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 20, color: C.text, lineHeight: 1.4, marginBottom: 24 }}>{q.q}</h2>

      {/* Voice option */}
      <button style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', background: C.tealSoft, borderRadius: 10, border: 'none', cursor: 'pointer', marginBottom: 20, fontSize: 13, color: C.teal, fontWeight: 600, fontFamily: 'Inter, sans-serif' }}>
        <Icon name="mic" size={16} color={C.teal} />
        Answer by voice instead
      </button>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        {q.opts.map((opt, i) => (
          <button key={opt} onClick={() => setSelected(i)}
            style={{ padding: '16px 18px', borderRadius: 14, border: `1.5px solid ${selected === i ? C.teal : C.border}`, background: selected === i ? C.tealSoft : '#fff', cursor: 'pointer', textAlign: 'left', fontSize: 15, color: selected === i ? C.teal : C.text, fontWeight: selected === i ? 700 : 400, fontFamily: 'Inter, sans-serif', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.15s' }}>
            {opt}
            {selected === i && <Icon name="check" size={18} color={C.teal} />}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
        {qIdx > 0 && (
          <button onClick={() => { setQIdx(qIdx - 1); setSelected(null) }}
            style={{ flex: 1, padding: '14px', borderRadius: 14, border: `1px solid ${C.border}`, background: '#fff', cursor: 'pointer', fontSize: 15, fontWeight: 700, color: C.secondary, fontFamily: 'Inter, sans-serif' }}>
            Back
          </button>
        )}
        <button
          onClick={() => { if (qIdx < followUpQuestions.length - 1) { setQIdx(qIdx + 1); setSelected(null) } else { setDone(true) } }}
          disabled={selected === null}
          style={{ flex: 2, padding: '14px', borderRadius: 14, border: 'none', background: selected !== null ? C.teal : C.border, cursor: selected !== null ? 'pointer' : 'not-allowed', fontSize: 15, fontWeight: 700, color: '#fff', fontFamily: 'Inter, sans-serif', transition: 'background 0.15s' }}>
          Continue when ready
        </button>
      </div>
    </div>
  )
}

// ─── Root app ─────────────────────────────────────────────────────────────────
type DesktopScreen = 'dashboard' | 'participants' | 'screenings' | 'support' | 'professionals' | 'referrals' | 'followup' | 'reports' | 'research' | 'settings' | 'profile'
type MobileScreen = 'youth-home' | 'coach' | 'screening' | 'feedback' | 'followup-mobile'

export default function App() {
  const [mode, setMode] = useState<'desktop' | 'mobile'>('desktop')
  const [desktopScreen, setDesktopScreen] = useState<DesktopScreen>('dashboard')
  const [mobileScreen, setMobileScreen] = useState<MobileScreen>('youth-home')

  const handleNavDesktop = (id: string) => {
    setDesktopScreen(id as DesktopScreen)
  }

  const desktopTitle: Record<string, string> = {
    dashboard: 'Dashboard', participants: 'Participants', screenings: 'Screenings',
    support: 'Support requests', professionals: 'Professionals', referrals: 'Referrals',
    followup: 'Follow-up', reports: 'Reports', research: 'Research workspace',
    settings: 'Settings', profile: 'Participant profile',
  }

  return (
    <div style={{ minHeight: '100vh', background: C.bg, fontFamily: 'Inter, sans-serif' }}>
      {/* Mode switcher */}
      <div style={{ position: 'fixed', top: 12, right: 12, zIndex: 1000, display: 'flex', gap: 4, background: '#fff', borderRadius: 12, padding: 4, boxShadow: '0 4px 16px rgba(20,35,55,0.12)', border: `1px solid ${C.border}` }}>
        {(['desktop', 'mobile'] as const).map(m => (
          <button key={m} onClick={() => setMode(m)}
            style={{ padding: '6px 16px', borderRadius: 9, border: 'none', background: mode === m ? C.navy : 'transparent', color: mode === m ? '#fff' : C.secondary, fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter, sans-serif', textTransform: 'capitalize', transition: 'all 0.15s' }}>
            {m === 'desktop' ? 'Admin / Counsellor' : 'Youth participant'}
          </button>
        ))}
      </div>

      {mode === 'desktop' ? (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
          <Sidebar active={desktopScreen === 'profile' ? 'participants' : desktopScreen} onNav={handleNavDesktop} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <TopBar title={desktopTitle[desktopScreen] || 'Prevent+'} />
            <div style={{ flex: 1, overflow: 'hidden', display: 'flex' }}>
              {desktopScreen === 'dashboard' && <Dashboard />}
              {desktopScreen === 'participants' && <Participants onSelectParticipant={() => setDesktopScreen('profile')} />}
              {desktopScreen === 'profile' && <ParticipantProfile />}
              {desktopScreen === 'support' && <SupportQueue />}
              {desktopScreen === 'referrals' && <Referrals />}
              {desktopScreen === 'screenings' && <Screenings />}
              {desktopScreen === 'reports' && <Reports />}
              {desktopScreen === 'research' && <Research />}
              {(desktopScreen === 'professionals' || desktopScreen === 'followup' || desktopScreen === 'settings') && (
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12, color: C.muted }}>
                  <Icon name="settings" size={40} color={C.border} />
                  <p style={{ fontSize: 16 }}>{desktopTitle[desktopScreen]} — navigate to this screen</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <MobileShell onBack={mobileScreen !== 'youth-home' ? () => setMobileScreen('youth-home') : undefined}>
          {mobileScreen === 'youth-home' && (
            <YouthHome onNavigate={s => {
              if (s === 'screening') setMobileScreen('screening')
              else if (s === 'coach') setMobileScreen('coach')
            }} />
          )}
          {mobileScreen === 'coach' && <Coach />}
          {mobileScreen === 'screening' && (
            <ScreeningQuestions onNext={() => setMobileScreen('feedback')} />
          )}
          {mobileScreen === 'feedback' && (
            <Feedback onNavigate={s => {
              if (s === 'followup') setMobileScreen('followup-mobile')
              else if (s === 'coach') setMobileScreen('coach')
              else if (s === 'support') setMobileScreen('youth-home')
            }} />
          )}
          {mobileScreen === 'followup-mobile' && <FollowUp />}
        </MobileShell>
      )}
    </div>
  )
}
