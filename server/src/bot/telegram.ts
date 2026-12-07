import { Bot, InlineKeyboard } from 'grammy';
import { env } from '../config/env.js';
import { prisma } from '../db.js';

let bot: Bot | null = null;

const admissionStatusLabels: Record<string, string> = {
  new: '🟡 Yangi',
  contacted: "📞 Bog'lanildi",
  accepted: '✅ Qabul qilindi',
  rejected: '❌ Rad etildi',
};

const inquiryStatusLabels: Record<string, string> = {
  new: '🟡 Yangi',
  replied: '✅ Javob berildi',
  closed: '🔒 Yopildi',
};

function isTelegramAdmin(userId?: number): boolean {
  if (env.telegramAdminIds.length === 0) return true;
  if (!userId) return false;
  return env.telegramAdminIds.includes(String(userId));
}

function formatAdmissionText(a: {
  id: number;
  studentName: string;
  grade: string;
  parentName: string;
  phone: string;
  note: string;
  status: string;
  handledBy?: string;
}) {
  const lines = [
    `🎓 <b>Yangi qabul arizasi (#${a.id})</b>`,
    `👤 <b>O'quvchi:</b> ${escapeHtml(a.studentName)}`,
    `🏫 <b>Sinf:</b> ${escapeHtml(a.grade)}`,
    `👨‍👩‍👧 <b>Ota-ona:</b> ${escapeHtml(a.parentName)}`,
    `📞 <b>Telefon:</b> ${escapeHtml(a.phone)}`,
    a.note ? `📝 <b>Izoh:</b> ${escapeHtml(a.note)}` : '',
    `📌 <b>Holati:</b> ${admissionStatusLabels[a.status] || a.status}`,
    a.handledBy ? `✍️ <b>Mas'ul:</b> ${escapeHtml(a.handledBy)}` : '',
  ].filter(Boolean);
  return lines.join('\n');
}

function formatInquiryText(i: {
  id: number;
  name: string;
  phone: string;
  subject: string;
  message: string;
  status: string;
  handledBy?: string;
}) {
  const lines = [
    `✉️ <b>Yangi aloqa murojaati (#${i.id})</b>`,
    `👤 <b>Ism:</b> ${escapeHtml(i.name)}`,
    `📞 <b>Telefon:</b> ${escapeHtml(i.phone)}`,
    `🏷 <b>Mavzu:</b> ${escapeHtml(i.subject)}`,
    `💬 <b>Xabar:</b> ${escapeHtml(i.message)}`,
    `📌 <b>Holati:</b> ${inquiryStatusLabels[i.status] || i.status}`,
    i.handledBy ? `✍️ <b>Mas'ul:</b> ${escapeHtml(i.handledBy)}` : '',
  ].filter(Boolean);
  return lines.join('\n');
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function startTelegramBot() {
  if (!env.telegramBotToken) {
    console.log('[Telegram] TELEGRAM_BOT_TOKEN kiritilmagan — bot oʻchiq rejimda.');
    return;
  }

  bot = new Bot(env.telegramBotToken);

  bot.command('start', async ctx => {
    await ctx.reply(
      [
        'Assalomu alaykum! 52-sonli umumta\'lim maktabi rasmiy boshqaruv boti.',
        `Chat ID: <code>${ctx.chat.id}</code>`,
        '',
        'Buyruqlar:',
        '/stat — Qabul va aloqa arizalari statistikasi',
        '/yangilik Sarlavha | Qisqa matn — Saytga tezkor yangilik qo\'shish',
      ].join('\n'),
      { parse_mode: 'HTML' }
    );
  });

  bot.command('stat', async ctx => {
    if (!isTelegramAdmin(ctx.from?.id)) {
      await ctx.reply('Bu buyruq faqat maktab adminlari uchun.');
      return;
    }
    const [totalAdm, newAdm, totalInq, newInq, newsCount] = await Promise.all([
      prisma.admission.count(),
      prisma.admission.count({ where: { status: 'new' } }),
      prisma.inquiry.count(),
      prisma.inquiry.count({ where: { status: 'new' } }),
      prisma.news.count(),
    ]);
    await ctx.reply(
      [
        '📊 <b>52-maktab statistikasi</b>',
        `🎓 Qabul arizalari: <b>${totalAdm}</b> (yangi: ${newAdm})`,
        `✉️ Aloqa xabarlari: <b>${totalInq}</b> (yangi: ${newInq})`,
        `📰 Yangiliklar soni: <b>${newsCount}</b>`,
      ].join('\n'),
      { parse_mode: 'HTML' }
    );
  });

  bot.command('yangilik', async ctx => {
    if (!isTelegramAdmin(ctx.from?.id)) {
      await ctx.reply('Bu buyruq faqat maktab adminlari uchun.');
      return;
    }
    const raw = ctx.match?.trim() || '';
    const [titlePart, descPart] = raw.split('|').map(s => s.trim());
    if (!titlePart || !descPart) {
      await ctx.reply("Namuna: /yangilik Yangi olimpiada g'alabasi | O'quvchilarimiz shahar bosqichida 1-o'rinni oldi.");
      return;
    }
    const created = await prisma.news.create({
      data: {
        cat: "E'lon",
        iconKey: 'megaphone',
        featured: false,
        title: titlePart,
        desc: descPart,
        contentJson: JSON.stringify([descPart]),
        dateLabel: new Date().toLocaleDateString('uz-UZ', { day: 'numeric', month: 'long', year: 'numeric' }),
        views: 1,
        readTime: '1 daqiqa',
      },
    });
    await ctx.reply(`✅ Yangilik saytga qo'shildi (#${created.id}): ${created.title}`);
  });

  bot.on('callback_query:data', async ctx => {
    if (!isTelegramAdmin(ctx.from?.id)) {
      await ctx.answerCallbackQuery({ text: 'Ruxsat berilmagan.', show_alert: true });
      return;
    }
    const data = ctx.callbackQuery.data;
    const handler = ctx.from.first_name || ctx.from.username || 'Admin';

    if (data.startsWith('adm:')) {
      const [, idStr, status] = data.split(':');
      const id = Number(idStr);
      const updated = await prisma.admission.update({
        where: { id },
        data: { status, handledBy: handler },
      });
      await ctx.editMessageText(formatAdmissionText(updated), {
        parse_mode: 'HTML',
        reply_markup: admissionKeyboard(updated.id),
      });
      await ctx.answerCallbackQuery({ text: `Holat yangilandi: ${admissionStatusLabels[status] || status}` });
      return;
    }

    if (data.startsWith('inq:')) {
      const [, idStr, status] = data.split(':');
      const id = Number(idStr);
      const updated = await prisma.inquiry.update({
        where: { id },
        data: { status, handledBy: handler },
      });
      await ctx.editMessageText(formatInquiryText(updated), {
        parse_mode: 'HTML',
        reply_markup: inquiryKeyboard(updated.id),
      });
      await ctx.answerCallbackQuery({ text: `Holat yangilandi: ${inquiryStatusLabels[status] || status}` });
    }
  });

  bot.catch(err => {
    console.error('[Telegram] Bot xatosi:', err.message);
  });

  bot
    .start({
      onStart: () => console.log('[Telegram] Bot ishga tushdi.'),
    })
    .catch(err => {
      console.error('[Telegram] Polling toʻxtadi (server ishlashda davom etadi):', err instanceof Error ? err.message : err);
    });
}

function admissionKeyboard(id: number) {
  return new InlineKeyboard()
    .text("📞 Bog'lanildi", `adm:${id}:contacted`)
    .text('✅ Qabul qilindi', `adm:${id}:accepted`)
    .row()
    .text('❌ Rad etildi', `adm:${id}:rejected`);
}

function inquiryKeyboard(id: number) {
  return new InlineKeyboard()
    .text('✅ Javob berildi', `inq:${id}:replied`)
    .text('🔒 Yopildi', `inq:${id}:closed`);
}

export async function notifyAdmission(a: {
  id: number;
  studentName: string;
  grade: string;
  parentName: string;
  phone: string;
  note: string;
  status: string;
}) {
  if (!bot || !env.telegramChatId) return;
  try {
    await bot.api.sendMessage(env.telegramChatId, formatAdmissionText(a), {
      parse_mode: 'HTML',
      reply_markup: admissionKeyboard(a.id),
    });
  } catch (err) {
    console.error('[Telegram] Ariza yuborishda xato:', err);
  }
}

export async function notifyInquiry(i: {
  id: number;
  name: string;
  phone: string;
  subject: string;
  message: string;
  status: string;
}) {
  if (!bot || !env.telegramChatId) return;
  try {
    await bot.api.sendMessage(env.telegramChatId, formatInquiryText(i), {
      parse_mode: 'HTML',
      reply_markup: inquiryKeyboard(i.id),
    });
  } catch (err) {
    console.error('[Telegram] Murojaat yuborishda xato:', err);
  }
}
