import React from "react";
import "./PrivacyPolicy.css";
import Hero from "../components/Hero"

export default function PrivacyPolicy() {
  return (
    <div className="PrivacyBackground">
    <Hero/>
    <div className="privacy-policy">
      <h1>Divot Privacy Policy</h1>
      <p><em>Effective as of October 26, 2025</em></p>

      <p>
        This Privacy Policy explains how <strong>Divot</strong> (“Divot,” “we,” “us,” or “our”)
        collects, uses, discloses, and safeguards your information when you use our mobile
        application, website, and related services (collectively, the “Service”).
        Please read this policy carefully. By using Divot, you consent to this policy.
      </p>

      <h2>1. Information We Collect</h2>
      <p>We collect personal and usage data in the following ways:</p>
      <ul>
        <li>
          <strong>Account Information:</strong> When you register or sign in (via email,
          Google, or Apple), we collect identifiers such as name, email address, username,
          and authentication credentials.
        </li>
        <li>
          <strong>Profile Data:</strong> This may include your profile photo, biography,
          location, golf course preferences, follower and following relationships, and
          other optional details you choose to share.
        </li>
        <li>
          <strong>Activity and Ratings Data:</strong> We collect information you post or
          create in the Service, including course ratings, comments, uploaded photos, and
          other user-generated content.
        </li>
        <li>
          <strong>Device & Technical Data:</strong> We automatically collect information
          such as IP address, device identifiers, operating system, browser type, screen
          resolution, and log data about how you interact with the Service.
        </li>
        <li>
          <strong>Location Data:</strong> With your permission, we collect approximate or
          precise location information to show nearby golf courses, friends, and relevant
          content.
        </li>
        <li>
          <strong>Cookies and Analytics:</strong> We use cookies and analytics services
          (like Google Analytics) to understand usage trends, improve performance, and
          personalize user experiences.
        </li>
        <li>
          <strong>Marketing & Communication Data:</strong> We store your preferences for
          marketing emails and notifications and may record engagement data to measure
          effectiveness.
        </li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <ul>
        <li>To provide, maintain, and improve the Service and its features.</li>
        <li>To personalize your experience and show content relevant to your golf interests.</li>
        <li>To enable social features such as following friends and viewing their course activity.</li>
        <li>To communicate with you about updates, support, and promotional content.</li>
        <li>To protect against fraud, abuse, or security threats.</li>
        <li>To comply with legal obligations and enforce our Terms of Service.</li>
        <li>To develop new features and perform data analytics and research.</li>
      </ul>

      <h2>3. How We Share Information</h2>
      <ul>
        <li>
          <strong>Public Content:</strong> Information you post (like reviews, ratings, and
          photos) is visible to other users and may be publicly accessible.
        </li>
        <li>
          <strong>Service Providers:</strong> We share data with trusted vendors that host
          our infrastructure, process analytics, send communications, or support operations.
        </li>
        <li>
          <strong>Advertising & Analytics Partners:</strong> We may allow limited data
          sharing with partners for aggregated analytics or interest-based advertising.
        </li>
        <li>
          <strong>Business Transfers:</strong> In the event of a merger, acquisition, or
          sale of assets, user data may be transferred as part of the transaction.
        </li>
        <li>
          <strong>Legal Requirements:</strong> We may disclose information where required
          by law, subpoena, or legal process, or to protect rights, safety, or property.
        </li>
      </ul>

      <h2>4. Your Choices and Rights</h2>
      <ul>
        <li>
          <strong>Access & Update:</strong> You may view or edit your profile and account
          information in your account settings.
        </li>
        <li>
          <strong>Data Portability & Deletion:</strong> You may request a copy or deletion of
          your data by contacting us at <a href="mailto:divotapp@gmail.com">divotapp@gmail.com</a>.
        </li>
        <li>
          <strong>Marketing Preferences:</strong> You can unsubscribe from marketing emails
          or notifications at any time.
        </li>
        <li>
          <strong>Location Services:</strong> You can disable location tracking via your
          device settings.
        </li>
        <li>
          <strong>Cookies:</strong> You can adjust cookie settings in your browser or device.
        </li>
      </ul>

      <h2>5. Data Retention</h2>
      <p>
        We retain your personal data as long as your account is active or as necessary to
        provide our Service, comply with legal obligations, resolve disputes, and enforce
        agreements. Aggregated or anonymized data may be retained indefinitely for analysis
        and product improvement.
      </p>

      <h2>6. Security</h2>
      <p>
        We employ administrative, technical, and physical safeguards to protect your data
        from unauthorized access or disclosure. However, no online service can guarantee
        absolute security. You are responsible for maintaining the confidentiality of your
        login credentials.
      </p>

      <h2>7. International Data Transfers</h2>
      <p>
        Divot is based in the United States. By using our Service, you acknowledge that your
        data may be transferred to and processed in the U.S. or other countries that may not
        provide the same level of data protection as your jurisdiction.
      </p>

      <h2>8. Children’s Privacy</h2>
      <p>
        Divot is not intended for individuals under the age of 13. If we learn that we have
        collected data from a child without parental consent, we will delete that data in
        accordance with applicable law.
      </p>

      <h2>9. Links to Other Sites</h2>
      <p>
        The Service may contain links to third-party websites or services that are not owned
        or controlled by Divot. We are not responsible for the privacy practices or content
        of these third parties.
      </p>

      <h2>10. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Updates will be posted with a
        new “Effective Date.” Continued use of the Service after updates means you accept
        the revised policy.
      </p>

      <h2>11. Contact Us</h2>
      <p>
        For questions or concerns about this Privacy Policy, please contact us at:<br />
        <strong>Email:</strong> <a href="mailto:divotapp@gmail.com">divotapp@gmail.com</a><br />
        <strong>Address:</strong> Divot, United States
      </p>

      <h2>12. Notice to European Users</h2>
      <p>
        If you are located in the European Economic Area or United Kingdom, you may have
        additional rights under the GDPR:
      </p>
      <ul>
        <li>
          The right to access, correct, delete, or transfer your personal data.
        </li>
        <li>
          The right to object to processing or withdraw consent at any time.
        </li>
        <li>
          The right to lodge a complaint with your local data protection authority.
        </li>
      </ul>

      <p>
        For GDPR inquiries, contact <a href="mailto:divotapp@gmail.com">divotapp@gmail.com</a>.
      </p>
    </div>
    </div>
  );
}
