import 'package:flutter/foundation.dart';

import 'amplifyconfiguration.dart';

/// Callback URLs registered in AWS Cognito for the hosted web app.
const _webRedirectUris = <String>[
  'https://www.mno.co.in/pqr/',
  'https://mno.co.in/pqr/',
];

/// Amplify config with OAuth redirect URIs matched to the current platform.
///
/// On web, Amplify requires a redirect URL that starts with the app base URL
/// (origin + `<base href>`), e.g. `https://www.mno.co.in/pqr/`.
String buildAmplifyConfig() {
  if (!kIsWeb) {
    return amplifyconfig;
  }

  final redirectUris = <String>{..._webRedirectUris};

  // Include the current origin/path for local web testing.
  final base = Uri.base;
  if (base.scheme.isNotEmpty && base.host.isNotEmpty) {
    var path = base.path;
    if (!path.endsWith('/')) {
      path = '$path/';
    }
    redirectUris.add('${base.origin}$path');
  }

  final redirectUriValue = redirectUris.join(',');

  return amplifyconfig
      .replaceAll(
        RegExp(r'"SignInRedirectURI": "[^"]*"'),
        '"SignInRedirectURI": "$redirectUriValue"',
      )
      .replaceAll(
        RegExp(r'"SignOutRedirectURI": "[^"]*"'),
        '"SignOutRedirectURI": "$redirectUriValue"',
      );
}
