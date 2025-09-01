
/**
 * Section Contact - Coordonnées, formulaires
 */
import { Mail, MapPin, Send, ExternalLink } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useLanguage } from '../hooks/useLanguage';

export default function ContactSection() {
  const { t } = useLanguage();

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
  content: 'taninjanakatv@gmail.com',
  action: 'mailto:taninjanakatv@gmail.com?subject=Contact%20depuis%20le%20site&body=Bonjour,%0D%0A%0D%0AJe%20vous%20contacte%20depuis%20votre%20site%20web...',
      actionLabel: t('contact_write_us')
    },
  // Phone contact removed per request
    {
      icon: MapPin,
      title: 'Localisation',
      content: 'LOT N°III Q-21 A Tsimbazaza\nAntananarivo, Madagascar',
      // Use direct coordinates to avoid issues with special characters in free-text queries
      action: 'https://www.google.com/maps/search/?api=1&query=-18.929730477619565,47.52847414005283',
      actionLabel: t('contact_see_maps')
    },
  // Horaires entry removed per request
  ];

  // Suppression de la section "Nos bureaux" - remplacée par info Madagascar
  const offices: Array<any> = [];

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            {t('contact_title')}
          </h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('contact_subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Formulaire de contact via Google Forms */}
          <div>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {t('contact_form')}
                </h2>
                <div className="text-center space-y-6">
                  <div className="bg-blue-50 rounded-lg p-6">
                    <Send className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {t('contact_easily')}
                    </h3>
                    <p className="text-gray-600 mb-6">
                      {t('contact_form_description')}
                    </p>
                    <Button 
                      asChild
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      <a 
                        href="https://docs.google.com/forms/d/e/1FAIpQLSeqJIUQxMADrTDw2ImEy-13mzICh0J8Dupo2azuQna8jtR3pw/viewform?fbclid=IwY2xjawLz6bFleHRuA2FlbQIxMQABHsGZ5UyFQTwu62LK3RJ56PvwE71a-VSfCKqNriDlvsw_9n8r9S87NLHRIldF_aem_SWzE_L_PMzzt7sa-J2S6aw"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        {t('contact_form_button')}
                      </a>
                    </Button>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600">
                      <strong>{t('contact_response_guarantee')}</strong> {t('contact_response_time')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Informations de contact */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {t('contact_info')}
            </h2>
            
            {/* Coordonnées principales */}
            <div className="grid gap-4 mb-8">
              {contactInfo.map((info, index) => (
                <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <info.icon className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {info.title}
                        </h3>
                        <p className="text-gray-600 whitespace-pre-line mb-2">
                          {info.content}
                        </p>
                        {info.action && (
                          <a 
                            href={info.action}
                            target={info.action.startsWith('http') ? '_blank' : undefined}
                            rel={info.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="text-blue-600 hover:text-blue-700 text-sm inline-flex items-center gap-1"
                          >
                            {info.actionLabel || 'Contacter'}
                            {info.action.startsWith('http') && <ExternalLink className="h-3 w-3" />}
                            {!info.action.startsWith('http') && ' →'}
                          </a>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Nos bureaux */}
            {offices.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Nos bureaux</h3>
                <div className="space-y-4">
                  {offices.map((office, index) => (
                    <Card key={index} className="border-0 shadow-md">
                      <CardContent className="p-4">
                        <h4 className="font-semibold text-gray-900 mb-2">
                          {office.city}
                        </h4>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>{office.address}</p>
                          <p>Tél: {office.phone}</p>
                          <p>Email: {office.email}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
            
            {/* Informations supplémentaires pour TANINJANAKA */}
            <div className="mt-6">
              <Card className="border-0 shadow-md bg-gradient-to-r from-blue-50 to-indigo-50">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {t('contact_about_taninjanaka')}
                  </h3>
                  <p className="text-gray-700 text-sm">
                    {t('contact_about_description')}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Carte interactive Google Maps */}
        <div className="mt-16">
          <Card className="border-0 shadow-lg overflow-hidden">
            <CardContent className="p-0">
              <div className="bg-gray-100 p-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  {t('contact_find_us')}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  LOT N°III Q-21 A Tsimbazaza, Antananarivo, Madagascar
                </p>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d641.100880666299!2d47.52847414005283!3d-18.929730477619565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x21f07df2f44818ab%3A0xfc8033cb1de6451c!2sONG%20IVORARY!5e1!3m2!1sfr!2smg!4v1756717060443!5m2!1sfr!2smg"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              />
              <div className="p-4 bg-gray-50 flex justify-between items-center">
                <div className="text-sm text-gray-600">
                  <strong>{t('contact_access')}</strong> {t('contact_access_description')}
                </div>
                <Button asChild variant="outline" size="sm">
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=-18.929730477619565,47.52847414005283"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {t('contact_open_maps')}
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
