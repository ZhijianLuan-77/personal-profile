'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Clock3, Copy, Eye, FileText, Github, Heart, Mail } from 'lucide-react';
import type { SiteConfig } from '@/lib/config';
import { useLocaleStore } from '@/lib/stores/localeStore';
import { withBasePath } from '@/lib/sitePath';

interface ProfileProps {
  author: SiteConfig['author'];
  social: SiteConfig['social'];
  features: SiteConfig['features'];
  researchInterests?: string[];
}

export default function Profile({ author, social, features }: ProfileProps) {
  const locale = useLocaleStore(state => state.locale);
  const zh = locale.startsWith('zh');
  const [liked, setLiked] = useState(false);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const [time, setTime] = useState('--:--');

  useEffect(() => {
    try { setLiked(localStorage.getItem('zhijian-homepage-liked') === 'true'); } catch {}
    const update = () => setTime(new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', hour12: false,
    }).format(new Date()));
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js';
    script.async = true;
    document.body.appendChild(script);
    return () => script.remove();
  }, []);

  useEffect(() => {
    if (copyState === 'idle') return;
    const timer = setTimeout(() => setCopyState('idle'), 2500);
    return () => clearTimeout(timer);
  }, [copyState]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(social.email || '');
      setCopyState('copied');
    } catch { setCopyState('error'); }
  }

  function toggleLike() {
    const next = !liked;
    setLiked(next);
    try { localStorage.setItem('zhijian-homepage-liked', String(next)); } catch {}
  }

  return (
    <div className="profile-panel">
      <div className="profile-heading">
        <div className="profile-photo"><Image src={withBasePath(author.avatar)} alt={author.name} width={216} height={270} className="profile-photo-image" priority /></div>
        <div className="profile-identity">
          <h1>{author.name}</h1>
          {author.english_name && author.english_name !== author.name && <p className="profile-english" lang="en">{author.english_name}</p>}
          <p className="profile-institution">{author.institution}</p>
          <p>{author.title}</p>
          {author.department && <p className="profile-department">{author.department}</p>}
        </div>
      </div>

      <div className="profile-actions">
        <Link href="/cv/" className="button-primary"><FileText size={15} aria-hidden="true" />{zh ? '查看简历' : 'View CV'}</Link>
        {social.email && <a href={'mailto:' + social.email} className="button-secondary"><Mail size={15} aria-hidden="true" />{zh ? '联系我' : 'Contact'}</a>}
      </div>

      {social.github && <div className="profile-social"><a href={social.github} target="_blank" rel="noopener noreferrer"><Github size={15} aria-hidden="true" /><span>GitHub</span></a></div>}

      <div className="contact-panel">
        <h2>{zh ? '欢迎交流' : 'Get in touch'}</h2>
        <p>{zh ? '欢迎围绕组合优化、资源配置与调度问题交流。' : 'Happy to discuss combinatorial optimization, resource allocation, and scheduling.'}</p>
        {social.email && <div className="email-row">
          <Mail size={14} aria-hidden="true" />
          <a href={'mailto:' + social.email}>{social.email}</a>
          <button type="button" onClick={copyEmail} className="copy-email" aria-label={zh ? '复制邮箱' : 'Copy email'} title={zh ? '复制邮箱' : 'Copy email'}>
            {copyState === 'copied' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
          </button>
        </div>}
        <p className="copy-feedback" role="status">{copyState === 'copied' ? (zh ? '邮箱已复制' : 'Email copied') : copyState === 'error' ? (zh ? '复制未成功，请选中邮箱复制。' : 'Copy failed. Please select the email address to copy.') : ''}</p>
      </div>

      <div className="profile-bottom">
        <span className="profile-clock"><Clock3 size={13} aria-hidden="true" /><span>{zh ? '北京时间' : 'Beijing'} {time}</span></span>
        {features.enable_likes && <button type="button" onClick={toggleLike} aria-pressed={liked} className={'like-button' + (liked ? ' is-liked' : '')}>
          <Heart size={14} fill={liked ? 'currentColor' : 'none'} aria-hidden="true" />{liked ? (zh ? '已喜欢' : 'Liked') : (zh ? '喜欢' : 'Like')}
        </button>}
        <span className="profile-views" role="status">
          <Eye size={14} aria-hidden="true" />
          <span>{zh ? '浏览次数：' : 'Views: '}<span id="busuanzi_value_site_pv">--</span>{zh ? ' 次' : ''}</span>
        </span>
      </div>
    </div>
  );
}
