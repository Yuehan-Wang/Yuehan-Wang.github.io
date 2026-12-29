import Head from 'next/head';
import styles from '../styles/article.module.css';

export default function PrivacyPage() {
  return (
    <article className={styles.article} lang="en">
      <Head>
        <title>Privacy Policy · Yuehan Wang</title>
        <meta key="privacy-description" name="description" content="Privacy policy for My Health Report." />
      </Head>
      <p className={styles.meta}>LAST UPDATED: DECEMBER 29, 2026</p>
      <h1 className={styles.title}>Privacy Policy</h1>
      <p className={styles.lead}>
        My Health Report is a personal app I built for myself. It reads my own health data from Google and emails me a daily report.
      </p>
      <div className={styles.body}>
        <h2>Who can use it</h2>
        <p>Only me. The app is not offered to the public, and it only reads data from a Google account that has given it permission.</p>

        <h2>What it reads</h2>
        <p>With permission, the app gets read-only access to these kinds of data through the Google Health API:</p>
        <ul>
          <li>Sleep</li>
          <li>Activity and fitness, such as steps, distance and exercise</li>
          <li>Health metrics and measurements, such as heart rate, heart rate variability and blood oxygen</li>
        </ul>
        <p>It cannot change or delete anything in the Google account.</p>

        <h2>How the data is used</h2>
        <p>The data is used only to work out trends and scores and to write the daily report. It is not sold, and it is not used for advertising.</p>

        <h2>Where it goes</h2>
        <ul>
          <li>The data and past reports are stored on a private cloud server that I manage, hosted on Microsoft Azure.</li>
          <li>A summary of the day&apos;s numbers is sent to Claude, an AI service from Anthropic, to write a short comment for the report.</li>
          <li>The finished report is sent by email through Gmail.</li>
        </ul>
        <p>The data is not shared with anyone else.</p>

        <h2>How long it is kept</h2>
        <p>
          Most detailed minute-by-minute readings are deleted after about 30 days. Sleep and exercise records, per-minute heart
          rate, hourly and daily summaries, and past reports are kept until I delete them.
        </p>

        <h2>Removing access</h2>
        <p>
          Access can be removed at any time from{' '}
          <a href="https://myaccount.google.com/connections">Google Account connections</a>. This stops the app from reading new
          data. Data already saved on the server has to be deleted separately.
        </p>

        <h2>Contact</h2>
        <p>
          Questions can be sent to me through <a href="https://github.com/Yuehan-Wang">my GitHub profile</a>.
        </p>
      </div>
    </article>
  );
}
