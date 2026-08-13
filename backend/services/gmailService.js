const { ImapFlow } = require("imapflow");
const { simpleParser } = require("mailparser");

const connectGmail = async (email, appPassword) => {

  const client = new ImapFlow({

    host: "imap.gmail.com",

    port: 993,

    secure: true,

    auth: {
      user: email,
      pass: appPassword,
    },

  });

  try {

    await client.connect();

    await client.logout();

    return {

      success: true,

      message: "Gmail connected successfully",

    };

  } catch (error) {

    return {

      success: false,

      message: error.message,

    };

  }

};

const fetchEmails = async (email, appPassword, limit = "50") => {

  const client = new ImapFlow({

    host: "imap.gmail.com",

    port: 993,

    secure: true,

    auth: {
      user: email,
      pass: appPassword,
    },

  });

  await client.connect();

  const lock = await client.getMailboxLock("INBOX");

  try {

    const emails = [];

    const mailbox = await client.mailboxOpen("INBOX");

    const totalEmails = mailbox.exists;

    let start;

    let end = totalEmails;

    if (limit === "all") {

      start = 1;

    } else {

      const emailLimit = Number(limit);

      start = Math.max(1, totalEmails - emailLimit + 1);

    }

    console.log(`Fetching emails ${start} to ${end}`);

    for await (const message of client.fetch(`${start}:${end}`, {

      envelope: true,

      source: true,

    })) {

      const parsed = await simpleParser(message.source);

      emails.push({

        from: parsed.from?.text || "Unknown Sender",

        subject: parsed.subject || "(No Subject)",

        date: parsed.date,

        body: parsed.text || "",

      });

    }

    return emails.reverse();

  } finally {

    lock.release();

    await client.logout();

  }

};

module.exports = {

  connectGmail,

  fetchEmails,

};