

import React from 'react';
import { Container, Typography, Box, Link } from '@mui/material';

const PrivacePage = () => {
  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Typography variant="h3" gutterBottom align="center">
        Privacy Policy
      </Typography>
      <Typography variant="subtitle1" gutterBottom align="center">
        Effective Date: [Insert Date]
      </Typography>

      <Box mt={4}>
        <Typography variant="h5" gutterBottom>
          1. Information We Collect
        </Typography>
        <Typography paragraph>
          We may collect the following information:
        </Typography>
        <ul>
          <li>
            <strong>Personal Information:</strong> When you generate invoices, we may collect your name, email address, company name, and any other information you choose to provide.
          </li>
          <li>
            <strong>Automatically Collected Information:</strong> We may automatically collect non-identifiable information such as your IP address, browser type, operating system, and pages you visit on our website.
          </li>
        </ul>

        <Typography variant="h5" gutterBottom mt={3}>
          2. How We Use Your Information
        </Typography>
        <Typography paragraph>
          We use your information to:
        </Typography>
        <ul>
          <li>Provide and improve our services, including generating invoices.</li>
          <li>Communicate with you regarding your use of our services.</li>
          <li>Ensure website security and prevent abuse.</li>
        </ul>

        <Typography variant="h5" gutterBottom mt={3}>
          3. Sharing Your Information
        </Typography>
        <Typography paragraph>
          We do <strong>not</strong> sell, trade, or rent your personal information to others. We may share information:
        </Typography>
        <ul>
          <li>With service providers that help us operate the website and deliver services.</li>
          <li>If required by law or to protect our rights.</li>
        </ul>

        <Typography variant="h5" gutterBottom mt={3}>
          4. Cookies and Tracking
        </Typography>
        <Typography paragraph>
          Our website may use cookies and similar technologies to enhance user experience. Cookies may be used to:
        </Typography>
        <ul>
          <li>Remember user preferences.</li>
          <li>Analyze website traffic.</li>
        </ul>
        <Typography paragraph>
          You can disable cookies through your browser settings, but some features of our website may not function properly.
        </Typography>

        <Typography variant="h5" gutterBottom mt={3}>
          5. Data Security
        </Typography>
        <Typography paragraph>
          We implement reasonable security measures to protect your information. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
        </Typography>

        <Typography variant="h5" gutterBottom mt={3}>
          6. Your Rights
        </Typography>
        <Typography paragraph>
          Depending on your location, you may have the following rights:
        </Typography>
        <ul>
          <li>Access the personal information we hold about you.</li>
          <li>Request corrections or deletions of your personal information.</li>
          <li>Opt-out of marketing communications.</li>
        </ul>
        <Typography paragraph>
          To exercise your rights, contact us at <Link href="mailto:[your email address]">[your email address]</Link>.
        </Typography>

        <Typography variant="h5" gutterBottom mt={3}>
          7. Third-Party Links
        </Typography>
        <Typography paragraph>
          Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites.
        </Typography>

        <Typography variant="h5" gutterBottom mt={3}>
          8. Children’s Privacy
        </Typography>
        <Typography paragraph>
          Our services are not directed to children under 13. We do not knowingly collect personal information from children.
        </Typography>

        <Typography variant="h5" gutterBottom mt={3}>
          9. Changes to This Policy
        </Typography>
        <Typography paragraph>
          We may update this Privacy Policy from time to time. The updated version will be posted on this page with a new effective date.
        </Typography>

        <Typography variant="h5" gutterBottom mt={3}>
          10. Contact Us
        </Typography>
        <Typography paragraph>
          If you have questions about this Privacy Policy, contact us at: <br />
          Email: <Link href="mailto:[your email address]">[your email address]</Link> <br />
          Website: <Link href="[your website URL]" target="_blank" rel="noopener noreferrer">[your website URL]</Link>
        </Typography>
      </Box>
    </Container>
  );
};

export default PrivacePage;
