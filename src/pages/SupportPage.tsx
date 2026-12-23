import { useRef, useState, type FormEvent } from 'react';
import { useOutletContext } from 'react-router-dom';
import { BANNER_MEDIA } from '../assets/media';
import { AlertNotice } from '../components/AlertNotice';
import { Button } from '../components/Button';
import { CopyAddressBar } from '../components/CopyAddressBar';
import { SupportCompassArt } from '../components/MinecraftArt';
import { PageBanner } from '../components/PageBanner';
import { CONNECTION_ADDRESSES, NETWORK_CONFIG } from '../config/network';
import { SUPPORT_FAQS } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import type { LayoutContext } from '../layout/SiteLayout';
import { getNetworkProvider } from '../services';
import type { SupportRequestType, SupportSubmissionResult } from '../types/minecraft';

export function SupportPage() {
  usePageMeta(
    'Support',
    'Frequently asked questions, connection help, ban appeals, and player reports for MazecraftMC Network.'
  );

  const { copiedValue, onCopyAddress } = useOutletContext<LayoutContext>();
  const ipCopied = copiedValue === NETWORK_CONFIG.serverHost;

  const [username, setUsername] = useState('');
  const [requestType, setRequestType] = useState<SupportRequestType>('Ban appeal');
  const [message, setMessage] = useState('');
  const [acceptedRules, setAcceptedRules] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{
    username?: string;
    message?: string;
    rules?: string;
    form?: string;
  }>({});
  const [result, setResult] = useState<SupportSubmissionResult | null>(null);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const msgRef = useRef<HTMLTextAreaElement | null>(null);
  const rulesRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    const cleanName = username.trim();
    const cleanMsg = message.trim();

    if (!cleanName) {
      nextErrors.username = 'Enter your Java or Bedrock username.';
    } else if (!/^[a-zA-Z0-9._-]{3,24}$/.test(cleanName)) {
      nextErrors.username = 'Use 3 to 24 valid username characters (letters, numbers, dot, underscore).';
    }

    if (cleanMsg.length < 20) {
      nextErrors.message = 'Provide at least 20 characters explaining what happened.';
    }

    if (!acceptedRules) {
      nextErrors.rules = 'Confirm you have read the server rules before submitting.';
    }

    setErrors(nextErrors);
    setResult(null);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.username) nameRef.current?.focus();
      else if (nextErrors.message) msgRef.current?.focus();
      else if (nextErrors.rules) rulesRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const provider = getNetworkProvider();
      const response = await provider.submitSupportRequest({
        username: cleanName,
        requestType,
        message: cleanMsg,
        acceptedRules,
      });
      setResult(response.data);
      setUsername('');
      setMessage('');
      setAcceptedRules(false);
    } catch (err: unknown) {
      setErrors({
        form:
          err instanceof Error
            ? err.message
            : 'Unable to submit your request right now. Please try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageBanner
        eyebrow="Help"
        title="Support & Appeals"
        lead="Connection info, common questions, ban appeals, and player reports."
        image={BANNER_MEDIA.support}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Support' }]}
      />

      <section className="page-section surface-deepslate">
        <div className="container">
          {/* Quick-connect bar with Minecraft compass emblem */}
          <div className="support-connect-bar">
            <SupportCompassArt />
            <div>
              <h2 style={{ fontSize: 20 }}>Trouble connecting?</h2>
              <div className="support-connect-meta">
                <span>
                  Java: <b>{NETWORK_CONFIG.referenceVersionRange}</b>
                </span>
                <span>
                  Bedrock port: <b>{NETWORK_CONFIG.bedrockPort}</b>
                </span>
              </div>
            </div>
            <CopyAddressBar
              address={CONNECTION_ADDRESSES.java}
              compact
              copied={ipCopied}
              onCopy={onCopyAddress}
            />
          </div>

          <div className="help-grid">
            <div className="help-stack">
              <div>
                <h2 className="help-subtitle">Frequently asked questions</h2>
                <div className="mc-acc">
                  {SUPPORT_FAQS.map((item) => (
                    <details key={item.q}>
                      <summary>{item.q}</summary>
                      <p>{item.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>

            <form className="mc-panel support-form" onSubmit={handleSubmit} noValidate>
              <div className="support-form__head">
                <h2>Send a request</h2>
                <p className="mc-muted">
                  Include your exact username and which mode this is about.
                </p>
              </div>

              {result ? (
                <AlertNotice
                  tone="emerald"
                  tag="Received"
                  title={`Ticket reference: ${result.ticketId}`}
                  body={result.summary}
                />
              ) : null}

              {errors.form ? (
                <AlertNotice
                  tone="redstone"
                  tag="Unavailable"
                  title="Request could not be sent"
                  body={errors.form}
                />
              ) : null}

              <div className="mc-field">
                <label className="mc-label" htmlFor="sf-username">
                  Minecraft username (required)
                </label>
                <input
                  ref={nameRef}
                  id="sf-username"
                  type="text"
                  className="mc-input mc-input--mono"
                  placeholder="YourName or .BedrockTag"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  aria-invalid={Boolean(errors.username)}
                  aria-describedby={errors.username ? 'sf-username-err' : undefined}
                />
                {errors.username ? (
                  <span id="sf-username-err" className="mc-error">
                    {errors.username}
                  </span>
                ) : null}
              </div>

              <div className="mc-field">
                <label className="mc-label" htmlFor="sf-type">
                  Request type
                </label>
                <select
                  id="sf-type"
                  className="mc-select"
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value as SupportRequestType)}
                >
                  <option value="Ban appeal">Ban appeal</option>
                  <option value="Purchase help">Purchase help</option>
                  <option value="Player report">Player report</option>
                </select>
              </div>

              <div className="mc-field">
                <label className="mc-label" htmlFor="sf-message">
                  What happened? (required, at least 20 characters)
                </label>
                <textarea
                  ref={msgRef}
                  id="sf-message"
                  className="mc-input"
                  placeholder="Describe the issue, realm name, and approximate date or time..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'sf-message-err' : undefined}
                />
                {errors.message ? (
                  <span id="sf-message-err" className="mc-error">
                    {errors.message}
                  </span>
                ) : null}
              </div>

              <div className="mc-field">
                <label className="mc-check" htmlFor="sf-rules">
                  <input
                    ref={rulesRef}
                    id="sf-rules"
                    type="checkbox"
                    checked={acceptedRules}
                    onChange={(e) => setAcceptedRules(e.target.checked)}
                    aria-invalid={Boolean(errors.rules)}
                    aria-describedby={errors.rules ? 'sf-rules-err' : undefined}
                  />
                  <span>I read the server rules.</span>
                </label>
                {errors.rules ? (
                  <span id="sf-rules-err" className="mc-error">
                    {errors.rules}
                  </span>
                ) : null}
              </div>

              <div>
                <Button type="submit" variant="gold" disabled={submitting}>
                  {submitting ? <span className="mc-spinner" aria-hidden="true" /> : null}
                  <span>{submitting ? 'Submitting' : 'Send request'}</span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
